package com.campusplanner;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Campus Resource Booking and Utilization System.
 * 
 * This Spring Boot application provides RESTful APIs for managing campus resources,
 * handling booking requests with conflict detection, multi-tier approval workflows,
 * and utilization analytics — aligned with UN SDG 4 (Quality Education).
 * 
 * @author CampusBook Team
 * @version 1.0.0
 */
@SpringBootApplication
public class CampusPlannerApplication {

    public static void main(String[] args) {
        SpringApplication.run(CampusPlannerApplication.class, args);
        System.out.println("==============================================");
        System.out.println(" Campus Planner Backend Started Successfully!");
        System.out.println(" API Base URL: http://localhost:8080/api");
        System.out.println(" H2 Console:  http://localhost:8080/h2-console");
        System.out.println("==============================================");
    }
}
