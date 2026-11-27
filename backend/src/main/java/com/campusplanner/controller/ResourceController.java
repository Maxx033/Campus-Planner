package com.campusplanner.controller;

import com.campusplanner.model.Resource;
import com.campusplanner.model.ResourceType;
import com.campusplanner.service.ResourceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for the Resource Catalog & Management Module.
 * Provides CRUD endpoints and filtering for campus resources.
 */
@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    private final ResourceService resourceService;

    @Autowired
    public ResourceController(ResourceService resourceService) {
        this.resourceService = resourceService;
    }

    /** GET /api/resources — List all resources with optional type filter */
    @GetMapping
    public ResponseEntity<List<Resource>> getAllResources(
            @RequestParam(required = false) ResourceType type) {
        List<Resource> resources = (type != null)
            ? resourceService.getResourcesByType(type)
            : resourceService.getAllResources();
        return ResponseEntity.ok(resources);
    }

    /** GET /api/resources/{id} — Get a single resource by ID */
    @GetMapping("/{id}")
    public ResponseEntity<?> getResourceById(@PathVariable String id) {
        return resourceService.getResourceById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    /** POST /api/resources — Add a new resource (Admin only) */
    @PostMapping
    public ResponseEntity<Resource> addResource(@Valid @RequestBody Resource resource) {
        Resource saved = resourceService.addResource(resource);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    /** PUT /api/resources/{id} — Update an existing resource */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateResource(@PathVariable String id,
                                            @Valid @RequestBody Resource resource) {
        try {
            resource.setId(id);
            Resource updated = resourceService.updateResource(resource);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", e.getMessage()));
        }
    }

    /** DELETE /api/resources/{id} — Remove a resource */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteResource(@PathVariable String id) {
        try {
            resourceService.deleteResource(id);
            return ResponseEntity.ok(Map.of("message", "Resource deleted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", e.getMessage()));
        }
    }
}
