package com.campusplanner.model;

/**
 * Enum representing the types of campus resources available for booking.
 * Each type maps to a specific category of academic or recreational facility.
 */
public enum ResourceType {
    CLASSROOM("Classroom"),
    COMPUTER_LAB("Computer Lab"),
    SEMINAR_HALL("Seminar Hall"),
    SPORTS_GROUND("Sports Ground"),
    EQUIPMENT("Portable Equipment"),
    AUDITORIUM("Auditorium");

    private final String label;

    ResourceType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
