package com.campusplanner.service;

import com.campusplanner.model.Resource;
import com.campusplanner.model.ResourceType;
import com.campusplanner.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

/**
 * Service class for managing campus resources (CRUD operations).
 * Handles business logic for resource inventory management.
 */
@Service
public class ResourceService {

    private final ResourceRepository resourceRepository;

    @Autowired
    public ResourceService(ResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    /** Retrieve all campus resources */
    public List<Resource> getAllResources() {
        return resourceRepository.findAll();
    }

    /** Find a resource by its unique ID */
    public Optional<Resource> getResourceById(String id) {
        return resourceRepository.findById(id);
    }

    /** Filter resources by type */
    public List<Resource> getResourcesByType(ResourceType type) {
        return resourceRepository.findByType(type);
    }

    /** Filter resources by minimum capacity */
    public List<Resource> getResourcesByMinCapacity(int minCapacity) {
        return resourceRepository.findByCapacityGreaterThanEqual(minCapacity);
    }

    /** Add a new resource to the inventory */
    public Resource addResource(Resource resource) {
        if (resource.isHighCapacityVenue()) {
            resource.setRequiresApproval(true);
        }
        return resourceRepository.save(resource);
    }

    /** Update an existing resource */
    public Resource updateResource(Resource resource) {
        if (!resourceRepository.existsById(resource.getId())) {
            throw new IllegalArgumentException("Resource not found: " + resource.getId());
        }
        return resourceRepository.save(resource);
    }

    /** Delete a resource from the inventory */
    public void deleteResource(String id) {
        if (!resourceRepository.existsById(id)) {
            throw new IllegalArgumentException("Resource not found: " + id);
        }
        resourceRepository.deleteById(id);
    }

    /** Get total count of resources */
    public long getTotalResourceCount() {
        return resourceRepository.count();
    }
}
