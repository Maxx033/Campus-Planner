package com.campusplanner.service;

import com.campusplanner.model.*;
import com.campusplanner.repository.BookingRepository;
import com.campusplanner.repository.ResourceRepository;
import com.campusplanner.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Service class for the Booking & Scheduling Engine.
 * 
 * Implements core business logic including:
 * - Real-time conflict detection to prevent double-bookings
 * - Two-tier approval workflow (auto-approve vs. pending admin review)
 * - Booking cancellation with slot release
 * - Admin approve/reject actions with audit logging
 */
@Service
public class BookingService {

    /** Available time slots for the scheduling grid (2-hour blocks, 9 AM to 9 PM) */
    public static final List<String> TIME_SLOTS = List.of(
        "9:00 AM - 11:00 AM",
        "11:00 AM - 1:00 PM",
        "1:00 PM - 3:00 PM",
        "3:00 PM - 5:00 PM",
        "5:00 PM - 7:00 PM",
        "7:00 PM - 9:00 PM"
    );

    private final BookingRepository bookingRepository;
    private final ResourceRepository resourceRepository;
    private final AuditLogRepository auditLogRepository;

    @Autowired
    public BookingService(BookingRepository bookingRepository,
                          ResourceRepository resourceRepository,
                          AuditLogRepository auditLogRepository) {
        this.bookingRepository = bookingRepository;
        this.resourceRepository = resourceRepository;
        this.auditLogRepository = auditLogRepository;
    }

    /**
     * CONFLICT DETECTION ALGORITHM:
     * Checks whether a given time slot on a specific date is already occupied
     * by an active booking (PENDING or APPROVED) for the same resource.
     * 
     * @param resourceId the resource to check
     * @param date       the booking date
     * @param timeSlot   the requested time slot
     * @return true if the slot is already taken (conflict exists)
     */
    public boolean hasConflict(String resourceId, LocalDate date, String timeSlot) {
        List<Booking> conflicts = bookingRepository.findConflictingBookings(resourceId, date, timeSlot);
        return !conflicts.isEmpty();
    }

    /**
     * Returns the list of available (non-conflicting) time slots for a resource on a given date.
     * This powers the interactive TimeSlotGrid on the frontend.
     * 
     * @param resourceId the resource ID
     * @param date       the target date
     * @return map of time slot to availability (true = available, false = booked)
     */
    public Map<String, Boolean> getSlotAvailability(String resourceId, LocalDate date) {
        List<Booking> activeBookings = bookingRepository.findActiveBookingsForResourceOnDate(resourceId, date);
        Set<String> bookedSlots = activeBookings.stream()
            .map(Booking::getTimeSlot)
            .collect(Collectors.toSet());

        Map<String, Boolean> availability = new LinkedHashMap<>();
        for (String slot : TIME_SLOTS) {
            availability.put(slot, !bookedSlots.contains(slot));
        }
        return availability;
    }

    /**
     * Creates a new booking request with built-in conflict detection
     * and two-tier approval logic.
     * 
     * - If the resource requires approval (Auditorium, Lab, Seminar Hall),
     *   the booking starts as PENDING.
     * - Otherwise (Classroom, Sports Ground), it is auto-APPROVED.
     * 
     * @throws IllegalStateException if a scheduling conflict is detected
     * @throws IllegalArgumentException if the resource does not exist
     */
    @Transactional
    public Booking createBooking(String resourceId, String userId, String userName,
                                 LocalDate date, String timeSlot, String purpose) {
        // 1. Validate resource exists
        Resource resource = resourceRepository.findById(resourceId)
            .orElseThrow(() -> new IllegalArgumentException("Resource not found: " + resourceId));

        // 2. Conflict detection — prevent double-booking
        if (hasConflict(resourceId, date, timeSlot)) {
            throw new IllegalStateException(
                "CONFLICT: Slot '" + timeSlot + "' on " + date +
                " is already booked for resource '" + resource.getName() + "'."
            );
        }

        // 3. Determine initial status based on approval policy
        BookingStatus initialStatus = resource.isRequiresApproval()
            ? BookingStatus.PENDING
            : BookingStatus.APPROVED;

        // 4. Create and save the booking
        String bookingId = "bk-" + UUID.randomUUID().toString().substring(0, 8);
        Booking booking = new Booking(bookingId, resourceId, userId, userName,
                                      date, timeSlot, purpose, initialStatus);
        bookingRepository.save(booking);

        // 5. Log the action in the audit trail
        String detail = "Booked '" + resource.getName() + "' on " + date + " (" + timeSlot + ")";
        auditLogRepository.save(new AuditLogEntry(
            "BOOKING_CREATED", userId, userName, resourceId, detail
        ));

        return booking;
    }

    /**
     * Approves a pending booking. Only accessible to users with approval authority.
     * 
     * @throws IllegalStateException if the booking is not in PENDING status
     */
    @Transactional
    public Booking approveBooking(String bookingId, String adminId, String adminName) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new IllegalArgumentException("Booking not found: " + bookingId));

        if (!booking.getStatus().canTransitionTo(BookingStatus.APPROVED)) {
            throw new IllegalStateException(
                "Cannot approve booking in status: " + booking.getStatus()
            );
        }

        booking.setStatus(BookingStatus.APPROVED);
        bookingRepository.save(booking);

        auditLogRepository.save(new AuditLogEntry(
            "BOOKING_APPROVED", adminId, adminName, booking.getResourceId(),
            "Approved booking " + bookingId + " for " + booking.getUserName()
        ));

        return booking;
    }

    /**
     * Rejects a pending booking.
     */
    @Transactional
    public Booking rejectBooking(String bookingId, String adminId, String adminName) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new IllegalArgumentException("Booking not found: " + bookingId));

        if (!booking.getStatus().canTransitionTo(BookingStatus.REJECTED)) {
            throw new IllegalStateException(
                "Cannot reject booking in status: " + booking.getStatus()
            );
        }

        booking.setStatus(BookingStatus.REJECTED);
        bookingRepository.save(booking);

        auditLogRepository.save(new AuditLogEntry(
            "BOOKING_REJECTED", adminId, adminName, booking.getResourceId(),
            "Rejected booking " + bookingId + " for " + booking.getUserName()
        ));

        return booking;
    }

    /**
     * Cancels a booking, immediately freeing the occupied time slot.
     * Users can cancel their own active or pending bookings.
     */
    @Transactional
    public Booking cancelBooking(String bookingId, String userId, String userName) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new IllegalArgumentException("Booking not found: " + bookingId));

        if (!booking.getStatus().canTransitionTo(BookingStatus.CANCELLED)) {
            throw new IllegalStateException(
                "Cannot cancel booking in status: " + booking.getStatus()
            );
        }

        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);

        auditLogRepository.save(new AuditLogEntry(
            "BOOKING_CANCELLED", userId, userName, booking.getResourceId(),
            "Cancelled booking " + bookingId
        ));

        return booking;
    }

    /** Get all bookings */
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    /** Get bookings for a specific user */
    public List<Booking> getBookingsByUser(String userId) {
        return bookingRepository.findByUserId(userId);
    }

    /** Get all pending bookings (for admin review panel) */
    public List<Booking> getPendingBookings() {
        return bookingRepository.findByStatus(BookingStatus.PENDING);
    }

    /** Get count of active bookings */
    public long getActiveBookingCount() {
        return bookingRepository.countByStatus(BookingStatus.APPROVED);
    }

    /** Get count of pending bookings */
    public long getPendingBookingCount() {
        return bookingRepository.countByStatus(BookingStatus.PENDING);
    }
}
