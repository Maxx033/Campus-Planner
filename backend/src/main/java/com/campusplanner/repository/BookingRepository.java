package com.campusplanner.repository;

import com.campusplanner.model.Booking;
import com.campusplanner.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

/**
 * JPA Repository for Booking entity.
 * Provides CRUD and custom queries for conflict detection and filtering.
 */
@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {

    /** Find all bookings by a specific user */
    List<Booking> findByUserId(String userId);

    /** Find all bookings for a specific resource */
    List<Booking> findByResourceId(String resourceId);

    /** Find all bookings with a given status */
    List<Booking> findByStatus(BookingStatus status);

    /** Find bookings by user and status */
    List<Booking> findByUserIdAndStatus(String userId, BookingStatus status);

    /**
     * Conflict Detection Query:
     * Finds active bookings (PENDING or APPROVED) that occupy
     * the same resource, date, and time slot.
     */
    @Query("SELECT b FROM Booking b WHERE b.resourceId = :resourceId " +
           "AND b.date = :date AND b.timeSlot = :timeSlot " +
           "AND (b.status = 'PENDING' OR b.status = 'APPROVED')")
    List<Booking> findConflictingBookings(
        @Param("resourceId") String resourceId,
        @Param("date") LocalDate date,
        @Param("timeSlot") String timeSlot
    );

    /**
     * Find all active bookings for a given resource on a specific date.
     * Used to build the slot availability grid.
     */
    @Query("SELECT b FROM Booking b WHERE b.resourceId = :resourceId " +
           "AND b.date = :date AND (b.status = 'PENDING' OR b.status = 'APPROVED')")
    List<Booking> findActiveBookingsForResourceOnDate(
        @Param("resourceId") String resourceId,
        @Param("date") LocalDate date
    );

    /** Count total bookings by status */
    long countByStatus(BookingStatus status);
}
