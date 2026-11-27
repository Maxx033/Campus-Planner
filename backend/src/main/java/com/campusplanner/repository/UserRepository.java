package com.campusplanner.repository;

import com.campusplanner.model.User;
import com.campusplanner.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

/**
 * JPA Repository for User entity.
 */
@Repository
public interface UserRepository extends JpaRepository<User, String> {

    /** Find a user by their email address (used for login simulation) */
    Optional<User> findByEmail(String email);

    /** Find all users with a specific role */
    List<User> findByRole(UserRole role);
}
