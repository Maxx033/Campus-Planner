'use client';

import { useApp } from '@/lib/store';
import { Header } from '@/components/Header';
import { BarChart } from '@/components/BarChart';
import { DonutChart } from '@/components/DonutChart';
import { formatDateTime } from '@/lib/utils';
import { TIME_SLOTS } from '@/lib/data';
import Link from 'next/link';

import ProtectedRoute from '@/components/ProtectedRoute';

export default function AnalyticsPage() {
  const { currentUser, resources, bookings, auditLog } = useApp();

  if (!currentUser) return null;

  if (currentUser.role !== 'administrator') {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="max-w-3xl mx-auto py-16 px-4 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 mb-6">Administrator privileges required to view analytics.</p>
            <Link href="/dashboard" className="text-indigo-600 hover:underline">Return to Dashboard</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const today = new Date().toISOString().split('T')[0];
  const activeBookings = bookings.filter(b => b.status === 'approved' && b.date >= today);
  
  const totalSlotsAvailableToday = resources.length * TIME_SLOTS.length;
  const bookingsToday = bookings.filter(b => b.status === 'approved' && b.date === today).length;
  const utilRate = totalSlotsAvailableToday > 0 ? Math.min(100, Math.round((bookingsToday / totalSlotsAvailableToday) * 100)) : 0;

  // Chart Data: Type
  const typeColors: Record<string, string> = {
    classroom: '#4f46e5', // indigo
    computer_lab: '#10b981', // emerald
    seminar_hall: '#8b5cf6', // purple
    sports_ground: '#f97316', // orange
    portable_equipment: '#14b8a6' // teal
  };
  const typeCounts = resources.reduce((acc, res) => {
    const count = bookings.filter(b => b.resourceId === res.id).length;
    acc[res.type] = (acc[res.type] || 0) + count;
    return acc;
  }, {} as Record<string, number>);
  const typeChartData = Object.entries(typeCounts).map(([type, count]) => ({
    label: type.replace('_', ' '),
    value: count,
    color: typeColors[type] || '#6b7280'
  }));

  // Chart Data: Status
  const statusColors: Record<string, string> = {
    approved: '#10b981',
    pending: '#f59e0b',
    rejected: '#ef4444',
    cancelled: '#9ca3af'
  };
  const statusCounts = bookings.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({
    label: status,
    value: count,
    color: statusColors[status]
  }));

  // Most Used
  const resourceUsage = resources.map(r => ({
    ...r,
    count: bookings.filter(b => b.resourceId === r.id).length
  })).sort((a, b) => b.count - a.count).slice(0, 5);
  const maxUsage = Math.max(...resourceUsage.map(r => r.count), 1);

  // Peak Usage
  const timeSlotUsage = TIME_SLOTS.map(ts => ({
    label: ts.label,
    value: bookings.filter(b => b.timeSlotId === ts.id).length,
    color: '#3b82f6'
  }));

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 pb-12">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics & Reports</h1>

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Total Resources</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{resources.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{bookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Active Bookings</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{activeBookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Today's Utilization</h3>
              <p className="text-3xl font-bold text-indigo-600 mt-2">{utilRate}%</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Bookings by Resource Type</h3>
              <div className="h-64">
                <BarChart data={typeChartData} />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Booking Status Distribution</h3>
              <div className="h-64 flex justify-center">
                <DonutChart data={statusChartData} size={240} centerLabel="Total" centerValue={bookings.length.toString()} />
              </div>
            </div>
          </div>

          {/* Usage Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Most Used Resources</h3>
              <div className="space-y-5">
                {resourceUsage.map(r => (
                  <div key={r.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{r.name}</span>
                      <span className="text-gray-500">{r.count} bookings</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${(r.count / maxUsage) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Peak Usage (Time Slots)</h3>
              <div className="h-48 mt-4">
                <BarChart data={timeSlotUsage} />
              </div>
            </div>
          </div>

          {/* Audit Log */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent System Activity</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {auditLog.slice(0, 20).map(log => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{formatDateTime(log.timestamp)}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{log.userName}</td>
                      <td className="px-4 py-3 text-sm text-indigo-600 font-medium">{log.action}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </ProtectedRoute>
  );
}
