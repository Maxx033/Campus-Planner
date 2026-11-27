package com.campusplanner.repository;

import com.campusplanner.model.AuditLogEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * JPA Repository for AuditLogEntry entity.
 */
@Repository
public interface AuditLogRepository extends JpaRepository<AuditLogEntry, Long> {

    /** Get all audit entries ordered by most recent first */
    List<AuditLogEntry> findAllByOrderByTimestampDesc();

    /** Find audit entries by the user who performed the action */
    List<AuditLogEntry> findByUserId(String userId);

    /** Find audit entries by affected resource */
    List<AuditLogEntry> findByResourceId(String resourceId);
}
