package com.campusplanner.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * JPA Entity representing a booking request for a campus resource.
 * Implements a state machine lifecycle: PENDING -> APPROVED/REJECTED -> CANCELLED.
 * Includes conflict detection metadata (resourceId + date + timeSlot).
 */
@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @Column(length = 50)
    private String id;

    /** ID of the resource being booked */
    @Column(nullable = false)
    private String resourceId;

    /** ID of the user who created the booking */
    @Column(nullable = false)
    private String userId;

    /** Name of the user who created the booking (denormalized for display) */
    @Column(nullable = false)
    private String userName;

    /** The date for which the resource is booked */
    @Column(nullable = false)
    private LocalDate date;

    /** Time slot identifier (e.g., "9:00 AM - 11:00 AM") */
    @NotBlank(message = "Time slot is required")
    @Column(nullable = false)
    private String timeSlot;

    /** Purpose or event name for the booking */
    @NotBlank(message = "Purpose is required")
    @Column(nullable = false)
    private String purpose;

    /** Current booking status */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status;

    /** Timestamp when the booking was created */
    @Column(nullable = false)
    private LocalDateTime createdAt;

    // --- Constructors ---

    public Booking() {
        this.createdAt = LocalDateTime.now();
    }

    public Booking(String id, String resourceId, String userId, String userName,
                   LocalDate date, String timeSlot, String purpose, BookingStatus status) {
        this.id = id;
        this.resourceId = resourceId;
        this.userId = userId;
        this.userName = userName;
        this.date = date;
        this.timeSlot = timeSlot;
        this.purpose = purpose;
        this.status = status;
        this.createdAt = LocalDateTime.now();
    }

    // --- Getters and Setters ---

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getResourceId() { return resourceId; }
    public void setResourceId(String resourceId) { this.resourceId = resourceId; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }

    public String getPurpose() { return purpose; }
    public void setPurpose(String purpose) { this.purpose = purpose; }

    public BookingStatus getStatus() { return status; }
    public void setStatus(BookingStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    /**
     * Checks if this booking is still active (not cancelled or rejected).
     * Used by the conflict detection algorithm.
     */
    public boolean isActive() {
        return this.status == BookingStatus.APPROVED || this.status == BookingStatus.PENDING;
    }

    /**
     * Checks if this booking conflicts with a given date and time slot
     * on the same resource. Two bookings conflict if they share the same
     * resourceId, date, and timeSlot and both are still active.
     * 
     * @param resourceId the resource to check
     * @param date the date to check
     * @param timeSlot the time slot to check
     * @return true if there is a scheduling conflict
     */
    public boolean conflictsWith(String resourceId, LocalDate date, String timeSlot) {
        return this.resourceId.equals(resourceId)
            && this.date.equals(date)
            && this.timeSlot.equals(timeSlot)
            && this.isActive();
    }

    @Override
    public String toString() {
        return "Booking{id='" + id + "', resource='" + resourceId +
               "', date=" + date + ", slot='" + timeSlot +
               "', status=" + status + "}";
    }
}
