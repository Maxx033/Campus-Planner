package com.campusplanner.controller;

import com.campusplanner.model.Booking;
import com.campusplanner.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for the Interactive Booking & Scheduling Engine.
 * 
 * Handles booking creation (with conflict detection), approval/rejection
 * workflows, cancellation, and slot availability queries.
 */
@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    @Autowired
    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    /** GET /api/bookings — List all bookings */
    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    /** GET /api/bookings/user/{userId} — Get bookings for a specific user */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Booking>> getBookingsByUser(@PathVariable String userId) {
        return ResponseEntity.ok(bookingService.getBookingsByUser(userId));
    }

    /** GET /api/bookings/pending — Get all pending bookings (admin review queue) */
    @GetMapping("/pending")
    public ResponseEntity<List<Booking>> getPendingBookings() {
        return ResponseEntity.ok(bookingService.getPendingBookings());
    }

    /**
     * GET /api/bookings/availability?resourceId=...&date=YYYY-MM-DD
     * Returns slot availability map for the TimeSlotGrid.
     */
    @GetMapping("/availability")
    public ResponseEntity<Map<String, Boolean>> getSlotAvailability(
            @RequestParam String resourceId,
            @RequestParam String date) {
        LocalDate bookingDate = LocalDate.parse(date);
        return ResponseEntity.ok(bookingService.getSlotAvailability(resourceId, bookingDate));
    }

    /**
     * POST /api/bookings — Create a new booking with conflict detection.
     * 
     * Request body:
     * {
     *   "resourceId": "res-01",
     *   "userId": "user-01",
     *   "userName": "Arjun Patel",
     *   "date": "2026-12-01",
     *   "timeSlot": "9:00 AM - 11:00 AM",
     *   "purpose": "Study Group Session"
     * }
     */
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Map<String, String> body) {
        try {
            String resourceId = body.get("resourceId");
            String userId = body.get("userId");
            String userName = body.get("userName");
            LocalDate date = LocalDate.parse(body.get("date"));
            String timeSlot = body.get("timeSlot");
            String purpose = body.get("purpose");

            Booking booking = bookingService.createBooking(
                resourceId, userId, userName, date, timeSlot, purpose
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(booking);

        } catch (IllegalStateException e) {
            // Conflict detected — slot already booked
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", e.getMessage()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }

    /** POST /api/bookings/{id}/approve — Approve a pending booking */
    @PostMapping("/{id}/approve")
    public ResponseEntity<?> approveBooking(@PathVariable String id,
                                            @RequestBody Map<String, String> body) {
        try {
            Booking booking = bookingService.approveBooking(
                id, body.get("adminId"), body.get("adminName")
            );
            return ResponseEntity.ok(booking);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** POST /api/bookings/{id}/reject — Reject a pending booking */
    @PostMapping("/{id}/reject")
    public ResponseEntity<?> rejectBooking(@PathVariable String id,
                                           @RequestBody Map<String, String> body) {
        try {
            Booking booking = bookingService.rejectBooking(
                id, body.get("adminId"), body.get("adminName")
            );
            return ResponseEntity.ok(booking);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** POST /api/bookings/{id}/cancel — Cancel a booking (frees the slot) */
    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable String id,
                                           @RequestBody Map<String, String> body) {
        try {
            Booking booking = bookingService.cancelBooking(
                id, body.get("userId"), body.get("userName")
            );
            return ResponseEntity.ok(booking);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
