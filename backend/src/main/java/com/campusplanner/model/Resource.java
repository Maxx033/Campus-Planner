package com.campusplanner.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.util.List;

/**
 * JPA Entity representing a bookable campus resource (room, lab, ground, equipment, auditorium).
 * Each resource has metadata including capacity, location, features, and an approval policy.
 */
@Entity
@Table(name = "resources")
public class Resource {

    @Id
    @Column(length = 50)
    private String id;

    @NotBlank(message = "Resource name is required")
    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ResourceType type;

    @Column(nullable = false)
    private String location;

    @Min(value = 1, message = "Capacity must be at least 1")
    @Column(nullable = false)
    private int capacity;

    /** Current operational status: available, in_use, or maintenance */
    @Column(nullable = false)
    private String status;

    /** Comma-separated list of features/amenities (e.g., "Projector, AC, Whiteboard") */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "resource_features", joinColumns = @JoinColumn(name = "resource_id"))
    @Column(name = "feature")
    private List<String> features;

    /** Whether bookings for this resource require admin approval */
    @Column(nullable = false)
    private boolean requiresApproval;

    // --- Constructors ---

    public Resource() {}

    public Resource(String id, String name, ResourceType type, String location,
                    int capacity, String status, List<String> features, boolean requiresApproval) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.location = location;
        this.capacity = capacity;
        this.status = status;
        this.features = features;
        this.requiresApproval = requiresApproval;
    }

    // --- Getters and Setters ---

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public ResourceType getType() { return type; }
    public void setType(ResourceType type) { this.type = type; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public int getCapacity() { return capacity; }
    public void setCapacity(int capacity) { this.capacity = capacity; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public List<String> getFeatures() { return features; }
    public void setFeatures(List<String> features) { this.features = features; }

    public boolean isRequiresApproval() { return requiresApproval; }
    public void setRequiresApproval(boolean requiresApproval) { this.requiresApproval = requiresApproval; }

    /**
     * Determines if this resource type is a high-capacity venue that
     * mandates administrative approval before confirming bookings.
     * 
     * @return true if the resource type requires approval by policy
     */
    public boolean isHighCapacityVenue() {
        return this.type == ResourceType.AUDITORIUM
            || this.type == ResourceType.SEMINAR_HALL
            || this.type == ResourceType.COMPUTER_LAB;
    }

    @Override
    public String toString() {
        return "Resource{id='" + id + "', name='" + name + "', type=" + type +
               ", capacity=" + capacity + ", status='" + status + "'}";
    }
}
