package com.campusplanner.model;

/**
 * Enum representing the access roles in the Campus Booking System.
 * Implements Role-Based Access Control (RBAC) for four distinct personas.
 */
public enum UserRole {
    STUDENT("Student"),
    FACULTY("Faculty"),
    FACILITY_STAFF("Facility Staff"),
    CAMPUS_ADMIN("Campus Administrator");

    private final String label;

    UserRole(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    /**
     * Checks whether this role has permission to approve or reject bookings.
     * Only Facility Staff and Campus Administrators have approval authority.
     * 
     * @return true if the role can approve/reject booking requests
     */
    public boolean canApproveBookings() {
        return this == FACILITY_STAFF || this == CAMPUS_ADMIN;
    }

    /**
     * Checks whether this role has permission to manage (add/edit/delete) resources.
     * 
     * @return true if the role can manage the resource inventory
     */
    public boolean canManageResources() {
        return this == FACILITY_STAFF || this == CAMPUS_ADMIN;
    }

    /**
     * Checks whether this role has access to campus-wide analytics and audit logs.
     * 
     * @return true if the role can view analytics dashboards
     */
    public boolean canViewAnalytics() {
        return this == CAMPUS_ADMIN;
    }
}
