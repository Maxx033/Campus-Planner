import { TimeSlot, User, Resource, Booking, AuditLogEntry } from '@/lib/types';

function getDateStringHelper(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

export const TIME_SLOTS: TimeSlot[] = [
  { id: 'slot-1', startTime: '09:00', endTime: '11:00', label: '9:00 AM – 11:00 AM' },
  { id: 'slot-2', startTime: '11:00', endTime: '13:00', label: '11:00 AM – 1:00 PM' },
  { id: 'slot-3', startTime: '13:00', endTime: '15:00', label: '1:00 PM – 3:00 PM' },
  { id: 'slot-4', startTime: '15:00', endTime: '17:00', label: '3:00 PM – 5:00 PM' },
  { id: 'slot-5', startTime: '17:00', endTime: '19:00', label: '5:00 PM – 7:00 PM' },
  { id: 'slot-6', startTime: '19:00', endTime: '21:00', label: '7:00 PM – 9:00 PM' },
];

export const DEMO_USERS: User[] = [
  { id: 'user-1', name: 'Arjun Mehta', role: 'student', department: 'Computer Science', email: 'arjun@campus.edu' },
  { id: 'user-2', name: 'Dr. Priya Sharma', role: 'faculty', department: 'Physics', email: 'priya@campus.edu' },
  { id: 'user-3', name: 'Rajesh Kumar', role: 'facility_staff', department: 'Operations', email: 'rajesh@campus.edu' },
  { id: 'user-4', name: 'Dr. Anita Desai', role: 'administrator', department: 'Administration', email: 'anita@campus.edu' },
];

export const SEED_RESOURCES: Resource[] = [
  { id: 'res-1', name: 'Room 101', type: 'classroom', building: 'Engineering Block A', location: 'Floor 1', capacity: 60, status: 'available', features: ['Whiteboard', 'Projector', 'AC'], description: 'Standard classroom for engineering students.', requiresApproval: false },
  { id: 'res-2', name: 'Room 203', type: 'classroom', building: 'Science Block B', location: 'Floor 2', capacity: 45, status: 'available', features: ['Smartboard', 'AC', 'Podium'], description: 'Classroom with smartboard setup.', requiresApproval: false },
  { id: 'res-3', name: 'Lecture Hall C1', type: 'classroom', building: 'Central Block', location: 'Ground Floor', capacity: 200, status: 'available', features: ['Mic System', 'Projector', 'Tiered Seating', 'AC'], description: 'Large tiered lecture hall for mass classes.', requiresApproval: false },
  { id: 'res-4', name: 'CS Lab 1', type: 'computer_lab', building: 'IT Building', location: 'Floor 1', capacity: 40, status: 'available', features: ['40 Workstations', 'High-Speed Internet', 'Projector'], description: 'General purpose computer lab for CS students.', requiresApproval: true },
  { id: 'res-5', name: 'CS Lab 2', type: 'computer_lab', building: 'IT Building', location: 'Floor 2', capacity: 35, status: 'available', features: ['35 Workstations', 'Dual Monitors', 'AC'], description: 'Advanced computer lab with dual monitor setups.', requiresApproval: true },
  { id: 'res-6', name: 'Multimedia Lab', type: 'computer_lab', building: 'Media Building', location: 'Floor 1', capacity: 25, status: 'available', features: ['iMacs', 'Adobe Suite', 'Drawing Tablets', 'Green Screen'], description: 'Lab for media and design students.', requiresApproval: true },
  { id: 'res-7', name: 'Gandhi Seminar Hall', type: 'seminar_hall', building: 'Admin Block', location: 'Ground Floor', capacity: 150, status: 'available', features: ['Stage', 'PA System', 'Projector', 'AC', 'Recording Setup'], description: 'Main seminar hall for large events.', requiresApproval: true },
  { id: 'res-8', name: 'Conference Room A', type: 'seminar_hall', building: 'Executive Wing', location: 'Floor 3', capacity: 30, status: 'available', features: ['Video Conferencing', 'Whiteboard', 'AC'], description: 'Conference room for faculty and staff.', requiresApproval: true },
  { id: 'res-9', name: 'Board Room', type: 'seminar_hall', building: 'Admin Block', location: 'Floor 2', capacity: 20, status: 'under_maintenance', features: ['Oval Table', 'Display Screen', 'Teleconferencing'], description: 'Executive board room for meetings.', requiresApproval: true },
  { id: 'res-10', name: 'Basketball Court', type: 'sports_ground', building: 'Sports Complex', location: 'Outdoor', capacity: 30, status: 'available', features: ['Floodlights', 'Scoreboard', 'Seating'], description: 'Outdoor basketball court.', requiresApproval: false },
  { id: 'res-11', name: 'Football Ground', type: 'sports_ground', building: 'Sports Complex', location: 'Outdoor', capacity: 100, status: 'available', features: ['Full Size Pitch', 'Floodlights', 'Goal Posts'], description: 'Standard size football ground.', requiresApproval: false },
  { id: 'res-12', name: 'Indoor Badminton Court', type: 'sports_ground', building: 'Sports Complex', location: 'Indoor', capacity: 10, status: 'available', features: ['4 Courts', 'Wooden Flooring', 'AC'], description: 'Indoor badminton facility.', requiresApproval: false },
  { id: 'res-13', name: 'Projector Set A', type: 'portable_equipment', building: 'AV Room, Building A', location: 'Building A', capacity: 1, status: 'available', features: ['4K Resolution', 'HDMI', 'Carry Case'], description: 'Portable 4K projector.', requiresApproval: false },
  { id: 'res-14', name: 'DSLR Camera Kit', type: 'portable_equipment', building: 'Media Room', location: 'Media Building', capacity: 1, status: 'available', features: ['Canon EOS R6', '3 Lenses', 'Tripod', 'Lighting Kit'], description: 'Complete DSLR camera kit for events.', requiresApproval: false },
  { id: 'res-15', name: 'PA System', type: 'portable_equipment', building: 'AV Room, Building A', location: 'Building A', capacity: 1, status: 'in_use', features: ['2 Speakers', 'Wireless Mic', 'Mixer', 'Cables'], description: 'Portable public address system.', requiresApproval: false },
  { id: 'res-16', name: 'Main Campus Auditorium', type: 'auditorium', building: 'Central Block', location: 'Ground Floor', capacity: 500, status: 'available', features: ['Stage', 'Balcony Seating', 'Professional AV', 'Green Room'], description: 'Primary venue for major university events.', requiresApproval: true },
  { id: 'res-17', name: 'Mini Auditorium', type: 'auditorium', building: 'Arts Wing', location: 'Floor 1', capacity: 150, status: 'available', features: ['Acoustic Panels', 'Projector', 'Tiered Seating'], description: 'Intimate auditorium for cultural events.', requiresApproval: true },
];

export const SEED_BOOKINGS: Booking[] = [
  { id: 'bk-1', resourceId: 'res-1', userId: 'user-1', userName: 'Arjun Mehta', date: getDateStringHelper(0), timeSlotId: 'slot-1', purpose: 'Study Group Session', status: 'approved', attendees: 15, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'bk-2', resourceId: 'res-7', userId: 'user-2', userName: 'Dr. Priya Sharma', date: getDateStringHelper(0), timeSlotId: 'slot-3', purpose: 'Physics Department Seminar', status: 'pending', attendees: 80, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'bk-3', resourceId: 'res-4', userId: 'user-1', userName: 'Arjun Mehta', date: getDateStringHelper(1), timeSlotId: 'slot-2', purpose: 'Programming Workshop', status: 'pending', attendees: 35, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'bk-4', resourceId: 'res-2', userId: 'user-2', userName: 'Dr. Priya Sharma', date: getDateStringHelper(1), timeSlotId: 'slot-1', purpose: 'Advanced Optics Lecture', status: 'approved', attendees: 40, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'bk-5', resourceId: 'res-10', userId: 'user-1', userName: 'Arjun Mehta', date: getDateStringHelper(0), timeSlotId: 'slot-5', purpose: 'Inter-department Tournament Practice', status: 'approved', attendees: 20, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'bk-6', resourceId: 'res-13', userId: 'user-2', userName: 'Dr. Priya Sharma', date: getDateStringHelper(2), timeSlotId: 'slot-1', purpose: 'Guest Lecture Setup', status: 'approved', attendees: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const SEED_AUDIT_LOG: AuditLogEntry[] = [
  { id: 'audit-1', timestamp: new Date().toISOString(), userId: 'user-1', userName: 'Arjun Mehta', action: 'Created Booking', details: 'Booked Room 101 for Study Group Session', resourceId: 'res-1', bookingId: 'bk-1' },
  { id: 'audit-2', timestamp: new Date().toISOString(), userId: 'user-2', userName: 'Dr. Priya Sharma', action: 'Created Booking', details: 'Requested Gandhi Seminar Hall for Physics Department Seminar', resourceId: 'res-7', bookingId: 'bk-2' },
  { id: 'audit-3', timestamp: new Date().toISOString(), userId: 'user-1', userName: 'Arjun Mehta', action: 'Created Booking', details: 'Requested CS Lab 1 for Programming Workshop', resourceId: 'res-4', bookingId: 'bk-3' },
  { id: 'audit-4', timestamp: new Date().toISOString(), userId: 'user-4', userName: 'Dr. Anita Desai', action: 'Approved Booking', details: 'Approved booking for Room 101', resourceId: 'res-1', bookingId: 'bk-1' },
];
