'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, UserRole, Resource, Booking, AuditLogEntry, ToastMessage, AppState } from '@/lib/types';
import { DEMO_USERS, SEED_RESOURCES, SEED_BOOKINGS, SEED_AUDIT_LOG } from '@/lib/data';
import { generateId } from '@/lib/utils';

export interface AppContextType extends AppState {
  login: (email: string) => boolean;
  logout: () => void;
  hydrated: boolean;
  addResource: (resource: Omit<Resource, 'id'>) => void;
  updateResource: (id: string, updates: Partial<Resource>) => void;
  deleteResource: (id: string) => void;
  createBooking: (data: { resourceId: string; date: string; timeSlotId: string; purpose: string; attendees: number }) => void;
  cancelBooking: (id: string) => void;
  approveBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
  isSlotBooked: (resourceId: string, date: string, timeSlotId: string) => boolean;
  getBookingsForResource: (resourceId: string, date: string) => Booking[];
  addToast: (type: ToastMessage['type'], message: string) => void;
  removeToast: (id: string) => void;
  resetData: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [resources, setResources] = useState<Resource[]>(SEED_RESOURCES);
  const [bookings, setBookings] = useState<Booking[]>(SEED_BOOKINGS);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(SEED_AUDIT_LOG);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('campus_currentUser');
      const storedResources = localStorage.getItem('campus_resources');
      const storedBookings = localStorage.getItem('campus_bookings');
      const storedAuditLog = localStorage.getItem('campus_auditLog');

      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed) setCurrentUser(parsed);
      }
      if (storedResources) setResources(JSON.parse(storedResources));
      if (storedBookings) setBookings(JSON.parse(storedBookings));
      if (storedAuditLog) setAuditLog(JSON.parse(storedAuditLog));
    } catch (e) {
      console.error('Failed to load data from localStorage', e);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      if (currentUser) {
        localStorage.setItem('campus_currentUser', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('campus_currentUser');
      }
      localStorage.setItem('campus_resources', JSON.stringify(resources));
      localStorage.setItem('campus_bookings', JSON.stringify(bookings));
      localStorage.setItem('campus_auditLog', JSON.stringify(auditLog));
    }
  }, [hydrated, currentUser, resources, bookings, auditLog]);

  const addToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = generateId();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addAuditLog = useCallback((action: string, details: string, resourceId?: string, bookingId?: string) => {
    if (!currentUser) return;
    setAuditLog((prev) => [
      {
        id: generateId(),
        timestamp: new Date().toISOString(),
        userId: currentUser.id,
        userName: currentUser.name,
        action,
        details,
        resourceId,
        bookingId,
      },
      ...prev,
    ]);
  }, [currentUser]);

  const login = useCallback((email: string) => {
    const user = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
      addToast('success', `Welcome back, ${user.name}`);
      return true;
    }
    return false;
  }, [addToast]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast('info', 'Logged out successfully');
  }, [addToast]);

  const switchRole = useCallback((role: UserRole) => {
    const user = DEMO_USERS.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      addToast('success', `Switched role to ${role}`);
      addAuditLog('Role Switched', `Switched role to ${role}`);
    }
  }, [addToast, addAuditLog]);

  const addResource = useCallback((resource: Omit<Resource, 'id'>) => {
    const newResource = { ...resource, id: generateId() } as Resource;
    setResources((prev) => [...prev, newResource]);
    addToast('success', 'Resource added successfully');
    addAuditLog('Resource Added', `Added resource ${newResource.name}`, newResource.id);
  }, [addToast, addAuditLog]);

  const updateResource = useCallback((id: string, updates: Partial<Resource>) => {
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
    addToast('success', 'Resource updated successfully');
    addAuditLog('Resource Updated', `Updated resource ${id}`, id);
  }, [addToast, addAuditLog]);

  const deleteResource = useCallback((id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
    addToast('success', 'Resource deleted successfully');
    addAuditLog('Resource Deleted', `Deleted resource ${id}`, id);
  }, [addToast, addAuditLog]);

  const createBooking = useCallback((data: { resourceId: string; date: string; timeSlotId: string; purpose: string; attendees: number }) => {
    const resource = resources.find(r => r.id === data.resourceId);
    if (!resource || !currentUser) return;

    const status = resource.requiresApproval ? 'pending' : 'approved';
    const newBooking: Booking = {
      ...data,
      id: generateId(),
      userId: currentUser.id,
      userName: currentUser.name,
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setBookings((prev) => [...prev, newBooking]);
    addToast('success', `Booking ${status === 'pending' ? 'requested' : 'confirmed'}`);
    addAuditLog('Booking Created', `Created booking for ${resource.name}`, resource.id, newBooking.id);
  }, [currentUser, resources, addToast, addAuditLog]);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelled', updatedAt: new Date().toISOString() } : b)));
    addToast('info', 'Booking cancelled');
    addAuditLog('Booking Cancelled', `Cancelled booking ${id}`, undefined, id);
  }, [addToast, addAuditLog]);

  const approveBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'approved', updatedAt: new Date().toISOString() } : b)));
    addToast('success', 'Booking approved');
    addAuditLog('Booking Approved', `Approved booking ${id}`, undefined, id);
  }, [addToast, addAuditLog]);

  const rejectBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'rejected', updatedAt: new Date().toISOString() } : b)));
    addToast('info', 'Booking rejected');
    addAuditLog('Booking Rejected', `Rejected booking ${id}`, undefined, id);
  }, [addToast, addAuditLog]);

  const isSlotBooked = useCallback((resourceId: string, date: string, timeSlotId: string) => {
    return bookings.some((b) => b.resourceId === resourceId && b.date === date && b.timeSlotId === timeSlotId && (b.status === 'approved' || b.status === 'pending'));
  }, [bookings]);

  const getBookingsForResource = useCallback((resourceId: string, date: string) => {
    return bookings.filter((b) => b.resourceId === resourceId && b.date === date && b.status !== 'cancelled');
  }, [bookings]);

  const resetData = useCallback(() => {
    localStorage.removeItem('campus_currentUser');
    localStorage.removeItem('campus_resources');
    localStorage.removeItem('campus_bookings');
    localStorage.removeItem('campus_auditLog');
    setCurrentUser(null);
    setResources(SEED_RESOURCES);
    setBookings(SEED_BOOKINGS);
    setAuditLog(SEED_AUDIT_LOG);
    setToasts([]);
    addToast('success', 'Data reset to defaults');
  }, [addToast]);

  if (!hydrated) return null;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        hydrated,
        resources,
        bookings,
        auditLog,
        toasts,

        addResource,
        updateResource,
        deleteResource,
        createBooking,
        cancelBooking,
        approveBooking,
        rejectBooking,
        isSlotBooked,
        getBookingsForResource,
        addToast,
        removeToast,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
