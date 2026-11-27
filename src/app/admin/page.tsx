'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { Header } from '@/components/Header';
import { Badge, getBookingBadgeVariant } from '@/components/Badge';
import { Modal } from '@/components/Modal';
import { formatDate } from '@/lib/utils';
import { TIME_SLOTS } from '@/lib/data';
import { CheckCircle, XCircle, Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';

import ProtectedRoute from '@/components/ProtectedRoute';

export default function AdminPage() {
  const { currentUser, bookings, resources, approveBooking, rejectBooking, updateResource, deleteResource, addResource } = useApp();
  const [activeTab, setActiveTab] = useState<'approvals' | 'bookings' | 'resources'>('approvals');
  
  // Resource Modal State
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  if (!currentUser) return null;

  if (currentUser.role === 'student' || currentUser.role === 'faculty') {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="max-w-3xl mx-auto py-16 px-4 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 mb-6">You do not have permission to view this page.</p>
            <Link href="/dashboard" className="text-indigo-600 hover:underline">Return to Dashboard</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending').sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const allBookings = [...bookings].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getResourceName = (id: string) => resources.find(r => r.id === id)?.name || 'Unknown';
  const getTimeLabel = (id: string) => TIME_SLOTS.find(t => t.id === id)?.label || 'Unknown';

  const handleEditResource = (resource: any) => {
    setEditingResource(resource);
    setFormData({ ...resource, features: resource.features.join(', ') });
    setIsResourceModalOpen(true);
  };

  const handleResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      features: formData.features.split(',').map((f: string) => f.trim()).filter(Boolean)
    };
    if (editingResource) {
      updateResource(editingResource.id, payload);
    } else {
      addResource(payload);
    }
    setIsResourceModalOpen(false);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Panel</h1>

          <div className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-8">
              <button onClick={() => setActiveTab('approvals')} className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'approvals' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Pending Approvals</button>
              <button onClick={() => setActiveTab('bookings')} className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'bookings' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>All Bookings</button>
              <button onClick={() => setActiveTab('resources')} className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'resources' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Manage Resources</button>
            </nav>
          </div>

          {activeTab === 'approvals' && (
            <div className="space-y-4">
              {pendingBookings.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
                  <CheckCircle className="mx-auto text-green-500 mb-3" size={40} />
                  <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
                  <p className="text-gray-500">No pending approvals require your attention.</p>
                </div>
              ) : (
                pendingBookings.map(b => (
                  <div key={b.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-lg text-gray-900">{b.userName}</h3>
                        <span className="text-sm text-gray-500">requests</span>
                        <span className="font-medium text-indigo-600">{getResourceName(b.resourceId)}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {formatDate(b.date)} • {getTimeLabel(b.timeSlotId)} • {b.attendees} attendees
                      </p>
                      <p className="text-sm bg-gray-50 p-2 rounded text-gray-700">"{b.purpose}"</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => rejectBooking(b.id)} className="flex items-center gap-2 px-4 py-2 text-red-700 bg-red-50 hover:bg-red-100 rounded-lg font-medium transition-colors">
                        <XCircle size={18} /> Reject
                      </button>
                      <button onClick={() => approveBooking(b.id)} className="flex items-center gap-2 px-4 py-2 text-green-700 bg-green-50 hover:bg-green-100 rounded-lg font-medium transition-colors">
                        <CheckCircle size={18} /> Approve
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resource</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {allBookings.map(b => (
                      <tr key={b.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatDate(b.date)}<br/><span className="text-gray-500">{getTimeLabel(b.timeSlotId)}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{getResourceName(b.resourceId)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{b.userName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant={getBookingBadgeVariant(b.status)}>{b.status.toUpperCase()}</Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{b.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div>
              <div className="flex justify-end mb-4">
                <button onClick={() => { setEditingResource(null); setFormData({name:'', type:'classroom', building:'', location:'', capacity:0, status:'available', features:'', description:'', requiresApproval:false}); setIsResourceModalOpen(true); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700">
                  Add New Resource
                </button>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resource</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type / Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {resources.map(r => (
                      <tr key={r.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{r.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.type.replace('_',' ')}<br/>{r.building} - {r.location}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.capacity}</td>
                        <td className="px-6 py-4 whitespace-nowrap"><Badge variant={r.status === 'available' ? 'success' : r.status === 'in_use' ? 'warning' : 'danger'}>{r.status}</Badge></td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button onClick={() => handleEditResource(r)} className="text-indigo-600 hover:text-indigo-900 mr-4"><Pencil size={18} /></button>
                          <button onClick={() => { if(confirm('Delete resource?')) deleteResource(r.id); }} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <Modal isOpen={isResourceModalOpen} onClose={() => setIsResourceModalOpen(false)} title={editingResource ? 'Edit Resource' : 'Add Resource'} size="lg">
            <form onSubmit={handleResourceSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Name</label><input required value={formData.name || ''} onChange={e=>setFormData({...formData, name:e.target.value})} className="w-full border rounded p-2"/></div>
                <div><label className="block text-sm font-medium mb-1">Type</label>
                  <select value={formData.type || 'classroom'} onChange={e=>setFormData({...formData, type:e.target.value})} className="w-full border rounded p-2">
                    <option value="classroom">Classroom</option><option value="computer_lab">Computer Lab</option><option value="seminar_hall">Seminar Hall</option><option value="sports_ground">Sports Ground</option><option value="portable_equipment">Equipment</option><option value="auditorium">Auditorium</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Building</label><input required value={formData.building || ''} onChange={e=>setFormData({...formData, building:e.target.value})} className="w-full border rounded p-2"/></div>
                <div><label className="block text-sm font-medium mb-1">Location</label><input required value={formData.location || ''} onChange={e=>setFormData({...formData, location:e.target.value})} className="w-full border rounded p-2"/></div>
                <div><label className="block text-sm font-medium mb-1">Capacity</label><input required type="number" value={formData.capacity || 0} onChange={e=>setFormData({...formData, capacity:parseInt(e.target.value)})} className="w-full border rounded p-2"/></div>
                <div><label className="block text-sm font-medium mb-1">Status</label>
                  <select value={formData.status || 'available'} onChange={e=>setFormData({...formData, status:e.target.value})} className="w-full border rounded p-2">
                    <option value="available">Available</option><option value="in_use">In Use</option><option value="under_maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Features (comma separated)</label><input value={formData.features || ''} onChange={e=>setFormData({...formData, features:e.target.value})} className="w-full border rounded p-2"/></div>
              <div><label className="block text-sm font-medium mb-1">Description</label><textarea required value={formData.description || ''} onChange={e=>setFormData({...formData, description:e.target.value})} className="w-full border rounded p-2" rows={3}/></div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="reqApprov" checked={formData.requiresApproval || false} onChange={e=>setFormData({...formData, requiresApproval:e.target.checked})} className="rounded"/>
                <label htmlFor="reqApprov" className="text-sm">Requires approval</label>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={()=>setIsResourceModalOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
              </div>
            </form>
          </Modal>

        </main>
      </div>
    </ProtectedRoute>
  );
}
