// ─── User Roles ──────────────────────────────────────────────────────────────

export type UserRole = 'student' | 'faculty' | 'facility_staff' | 'administrator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

// ─── Resources ───────────────────────────────────────────────────────────────

export type ResourceType =
  | 'classroom'
  | 'computer_lab'
  | 'seminar_hall'
  | 'sports_ground'
  | 'portable_equipment'
  | 'auditorium';

export type ResourceStatus = 'available' | 'in_use' | 'under_maintenance';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  building: string;
  location: string;
  capacity: number;
  status: ResourceStatus;
  features: string[];
  description: string;
  requiresApproval: boolean;
}

// ─── Bookings ────────────────────────────────────────────────────────────────

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface Booking {
  id: string;
  resourceId: string;
  userId: string;
  userName: string;
  date: string;            // YYYY-MM-DD
  timeSlotId: string;
  purpose: string;
  status: BookingStatus;
  attendees: number;
  createdAt: string;       // ISO timestamp
  updatedAt: string;       // ISO timestamp
}

// ─── Time Slots ──────────────────────────────────────────────────────────────

export interface TimeSlot {
  id: string;
  startTime: string;       // "09:00"
  endTime: string;         // "11:00"
  label: string;           // "9:00 AM – 11:00 AM"
}

// ─── Audit Log ───────────────────────────────────────────────────────────────

export interface AuditLogEntry {
  id: string;
  timestamp: string;       // ISO timestamp
  userId: string;
  userName: string;
  action: string;
  details: string;
  resourceId?: string;
  bookingId?: string;
}

// ─── Toast Notifications ─────────────────────────────────────────────────────

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

// ─── App State ───────────────────────────────────────────────────────────────

export interface AppState {
  currentUser: User | null;
  resources: Resource[];
  bookings: Booking[];
  auditLog: AuditLogEntry[];
  toasts: ToastMessage[];
}

// ─── Display Helpers ─────────────────────────────────────────────────────────

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  classroom: 'Classroom',
  computer_lab: 'Computer Lab',
  seminar_hall: 'Seminar Hall',
  sports_ground: 'Sports Ground',
  portable_equipment: 'Portable Equipment',
  auditorium: 'Auditorium',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  student: 'Student',
  faculty: 'Faculty',
  facility_staff: 'Facility Staff',
  administrator: 'Campus Administrator',
};

export const STATUS_COLORS: Record<BookingStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  cancelled: 'bg-gray-100 text-gray-600',
};

export const RESOURCE_STATUS_COLORS: Record<ResourceStatus, string> = {
  available: 'bg-emerald-100 text-emerald-800',
  in_use: 'bg-blue-100 text-blue-800',
  under_maintenance: 'bg-orange-100 text-orange-800',
};
