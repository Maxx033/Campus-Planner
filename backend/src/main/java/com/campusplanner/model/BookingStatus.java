package com.campusplanner.model;

/**
 * Enum representing the lifecycle status of a booking request.
 * Implements a simple state machine:
 *   PENDING -> APPROVED | REJECTED
 *   APPROVED -> CANCELLED
 *   PENDING -> CANCELLED
 */
public enum BookingStatus {
    PENDING("Pending"),
    APPROVED("Approved"),
    REJECTED("Rejected"),
    CANCELLED("Cancelled");

    private final String label;

    BookingStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    /**
     * Checks if this status can transition to the given target status.
     * Enforces valid state transitions in the booking lifecycle.
     * 
     * @param target the desired next status
     * @return true if the transition is valid
     */
    public boolean canTransitionTo(BookingStatus target) {
        return switch (this) {
            case PENDING -> target == APPROVED || target == REJECTED || target == CANCELLED;
            case APPROVED -> target == CANCELLED;
            case REJECTED, CANCELLED -> false;
        };
    }
}
