package com.campusplanner.controller;

import com.campusplanner.model.AuditLogEntry;
import com.campusplanner.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for the Analytics & Reporting Dashboard.
 * Provides campus-wide utilization metrics, booking distributions,
 * peak-hour analysis, and audit trail access.
 */
@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @Autowired
    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    /** GET /api/analytics/dashboard — High-level campus metrics */
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardMetrics() {
        return ResponseEntity.ok(analyticsService.getDashboardMetrics());
    }

    /** GET /api/analytics/bookings-by-type — Bookings grouped by resource type */
    @GetMapping("/bookings-by-type")
    public ResponseEntity<Map<String, Long>> getBookingsByResourceType() {
        return ResponseEntity.ok(analyticsService.getBookingsByResourceType());
    }

    /** GET /api/analytics/peak-usage — Booking counts by time slot */
    @GetMapping("/peak-usage")
    public ResponseEntity<Map<String, Long>> getPeakUsage() {
        return ResponseEntity.ok(analyticsService.getPeakUsageByTimeSlot());
    }

    /** GET /api/analytics/status-distribution — Booking status percentage breakdown */
    @GetMapping("/status-distribution")
    public ResponseEntity<Map<String, Double>> getStatusDistribution() {
        return ResponseEntity.ok(analyticsService.getStatusDistribution());
    }

    /** GET /api/analytics/audit-log — Full audit trail (most recent first) */
    @GetMapping("/audit-log")
    public ResponseEntity<List<AuditLogEntry>> getAuditLog() {
        return ResponseEntity.ok(analyticsService.getAuditLog());
    }
}
