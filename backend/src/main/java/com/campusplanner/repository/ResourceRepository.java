package com.campusplanner.repository;

import com.campusplanner.model.Resource;
import com.campusplanner.model.ResourceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * JPA Repository for Resource entity.
 * Provides CRUD operations and custom queries for filtering campus resources.
 */
@Repository
public interface ResourceRepository extends JpaRepository<Resource, String> {

    /** Find all resources of a given type */
    List<Resource> findByType(ResourceType type);

    /** Find resources with capacity >= a minimum threshold */
    List<Resource> findByCapacityGreaterThanEqual(int minCapacity);

    /** Find resources by operational status */
    List<Resource> findByStatus(String status);

    /** Find resources by type and minimum capacity */
    List<Resource> findByTypeAndCapacityGreaterThanEqual(ResourceType type, int minCapacity);
}
