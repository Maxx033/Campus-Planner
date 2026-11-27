-- ============================================
-- Campus Planner - Seed Data (H2 Database)
-- ============================================

-- Demo Users (matching frontend login credentials)
INSERT INTO users (id, name, email, role) VALUES ('user-01', 'Arjun Patel', 'arjun@campus.edu', 'STUDENT');
INSERT INTO users (id, name, email, role) VALUES ('user-02', 'Priya Sharma', 'priya@campus.edu', 'FACULTY');
INSERT INTO users (id, name, email, role) VALUES ('user-03', 'Rajesh Kumar', 'rajesh@campus.edu', 'FACILITY_STAFF');
INSERT INTO users (id, name, email, role) VALUES ('user-04', 'Anita Desai', 'anita@campus.edu', 'CAMPUS_ADMIN');
INSERT INTO users (id, name, email, role) VALUES ('user-05', 'Vikram Singh', 'vikram@campus.edu', 'STUDENT');
INSERT INTO users (id, name, email, role) VALUES ('user-06', 'Sneha Reddy', 'sneha@campus.edu', 'FACULTY');

-- Campus Resources
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-01', 'Room 101 - Smart Classroom', 'CLASSROOM', 'Academic Block A, Floor 1', 60, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-02', 'Room 205 - Lecture Hall', 'CLASSROOM', 'Academic Block B, Floor 2', 120, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-03', 'Room 102 - Tutorial Room', 'CLASSROOM', 'Academic Block A, Floor 1', 30, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-04', 'CS Lab 1 - Programming Lab', 'COMPUTER_LAB', 'IT Building, Floor 1', 40, 'available', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-05', 'CS Lab 2 - Networks Lab', 'COMPUTER_LAB', 'IT Building, Floor 2', 35, 'available', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-06', 'CS Lab 3 - AI/ML Lab', 'COMPUTER_LAB', 'IT Building, Floor 3', 30, 'in_use', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-07', 'Seminar Hall A', 'SEMINAR_HALL', 'Central Block, Floor 1', 200, 'available', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-08', 'Seminar Hall B', 'SEMINAR_HALL', 'Central Block, Floor 2', 150, 'available', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-09', 'Cricket Ground', 'SPORTS_GROUND', 'Sports Complex - East', 200, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-10', 'Basketball Court', 'SPORTS_GROUND', 'Sports Complex - West', 50, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-11', 'Badminton Court', 'SPORTS_GROUND', 'Indoor Stadium', 20, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-12', 'Projector Set A', 'EQUIPMENT', 'AV Department, Admin Block', 1, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-13', 'DSLR Camera Kit', 'EQUIPMENT', 'Media Lab, IT Building', 1, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-14', 'PA System (Portable)', 'EQUIPMENT', 'AV Department, Admin Block', 1, 'maintenance', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-15', 'Video Conferencing Kit', 'EQUIPMENT', 'AV Department, Admin Block', 1, 'available', false);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-16', 'Main Campus Auditorium', 'AUDITORIUM', 'Central Block, Ground Floor', 500, 'available', true);
INSERT INTO resources (id, name, type, location, capacity, status, requires_approval) VALUES ('res-17', 'Mini Auditorium', 'AUDITORIUM', 'Academic Block C, Floor 1', 150, 'available', true);

-- Resource Features
INSERT INTO resource_features (resource_id, feature) VALUES ('res-01', 'Projector');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-01', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-01', 'Smart Board');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-02', 'Projector');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-02', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-02', 'Mic System');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-04', '40 PCs');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-04', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-04', 'Projector');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-05', '35 PCs');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-05', 'Network Equipment');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-06', '30 GPU Workstations');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-06', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-07', 'Stage');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-07', 'AV System');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-07', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-16', 'Stage');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-16', 'Professional AV');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-16', 'Green Room');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-16', 'AC');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-17', 'Stage');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-17', 'AV System');
INSERT INTO resource_features (resource_id, feature) VALUES ('res-17', 'AC');
