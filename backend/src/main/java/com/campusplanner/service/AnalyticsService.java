package com.campusplanner.service;

import com.campusplanner.model.*;
import com.campusplanner.repository.BookingRepository;
import com.campusplanner.repository.ResourceRepository;
import com.campusplanner.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Service class providing campus-wide utilization analytics.
 * 
 * Generates metrics for the Administrator dashboard including:
 * - Total asset counts and active booking counts
 * - Resource utilization percentages by type
 * - Booking status breakdown (approved, pending, rejected, cancelled)
 * - Peak usage analysis by time slot
 */
@Service
public class AnalyticsService {

    private final BookingRepository bookingRepository;
    private final ResourceRepository resourceRepository;
    private final AuditLogRepository auditLogRepository;

    @Autowired
    public AnalyticsService(BookingRepository bookingRepository,
                            ResourceRepository resourceRepository,
                            AuditLogRepository auditLogRepository) {
        this.bookingRepository = bookingRepository;
        this.resourceRepository = resourceRepository;
        this.auditLogRepository = auditLogRepository;
    }

    /**
     * Returns a summary of key campus-wide metrics.
     */
    public Map<String, Object> getDashboardMetrics() {
        Map<String, Object> metrics = new LinkedHashMap<>();
        metrics.put("totalResources", resourceRepository.count());
        metrics.put("totalBookings", bookingRepository.count());
        metrics.put("activeBookings", bookingRepository.countByStatus(BookingStatus.APPROVED));
        metrics.put("pendingBookings", bookingRepository.countByStatus(BookingStatus.PENDING));
        metrics.put("rejectedBookings", bookingRepository.countByStatus(BookingStatus.REJECTED));
        metrics.put("cancelledBookings", bookingRepository.countByStatus(BookingStatus.CANCELLED));
        return metrics;
    }

    /**
     * Calculates the number of bookings per resource type.
     * Used for the horizontal bar chart on the analytics dashboard.
     */
    public Map<String, Long> getBookingsByResourceType() {
        List<Booking> allBookings = bookingRepository.findAll();
        Map<String, Long> countByType = new LinkedHashMap<>();

        for (ResourceType type : ResourceType.values()) {
            countByType.put(type.getLabel(), 0L);
        }

        for (Booking booking : allBookings) {
            resourceRepository.findById(booking.getResourceId()).ifPresent(resource -> {
                String label = resource.getType().getLabel();
                countByType.merge(label, 1L, Long::sum);
            });
        }

        return countByType;
    }

    /**
     * Calculates booking distribution across time slots to identify peak usage hours.
     * Used for peak-hour analysis in the analytics dashboard.
     */
    public Map<String, Long> getPeakUsageByTimeSlot() {
        List<Booking> activeBookings = bookingRepository.findAll().stream()
            .filter(Booking::isActive)
            .collect(Collectors.toList());

        Map<String, Long> slotCounts = new LinkedHashMap<>();
        for (String slot : BookingService.TIME_SLOTS) {
            slotCounts.put(slot, 0L);
        }

        for (Booking booking : activeBookings) {
            slotCounts.merge(booking.getTimeSlot(), 1L, Long::sum);
        }

        return slotCounts;
    }

    /**
     * Returns the booking status distribution as a percentage breakdown.
     * Used for the donut chart visualization.
     */
    public Map<String, Double> getStatusDistribution() {
        long total = bookingRepository.count();
        Map<String, Double> distribution = new LinkedHashMap<>();

        if (total == 0) {
            for (BookingStatus status : BookingStatus.values()) {
                distribution.put(status.getLabel(), 0.0);
            }
            return distribution;
        }

        for (BookingStatus status : BookingStatus.values()) {
            long count = bookingRepository.countByStatus(status);
            double percentage = Math.round((count * 100.0 / total) * 10.0) / 10.0;
            distribution.put(status.getLabel(), percentage);
        }

        return distribution;
    }

    /**
     * Returns the full audit log ordered by most recent first.
     */
    public List<AuditLogEntry> getAuditLog() {
        return auditLogRepository.findAllByOrderByTimestampDesc();
    }
}
