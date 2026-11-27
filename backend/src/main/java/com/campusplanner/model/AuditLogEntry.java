package com.campusplanner.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * JPA Entity representing an immutable audit log entry.
 * Records every significant action (booking creation, approval, rejection,
 * cancellation, resource changes) for compliance and analytics.
 */
@Entity
@Table(name = "audit_log")
public class AuditLogEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Description of the action performed */
    @Column(nullable = false)
    private String action;

    /** ID of the user who performed the action */
    @Column(nullable = false)
    private String userId;

    /** Display name of the user */
    @Column(nullable = false)
    private String userName;

    /** ID of the affected resource (nullable for non-resource actions) */
    private String resourceId;

    /** Additional details about the action */
    private String details;

    /** Timestamp when the action was recorded */
    @Column(nullable = false)
    private LocalDateTime timestamp;

    // --- Constructors ---

    public AuditLogEntry() {
        this.timestamp = LocalDateTime.now();
    }

    public AuditLogEntry(String action, String userId, String userName,
                         String resourceId, String details) {
        this.action = action;
        this.userId = userId;
        this.userName = userName;
        this.resourceId = resourceId;
        this.details = details;
        this.timestamp = LocalDateTime.now();
    }

    // --- Getters and Setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getResourceId() { return resourceId; }
    public void setResourceId(String resourceId) { this.resourceId = resourceId; }

    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

    @Override
    public String toString() {
        return "AuditLog{action='" + action + "', user='" + userName +
               "', resource='" + resourceId + "', at=" + timestamp + "}";
    }
}
