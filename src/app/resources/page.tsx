'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { ResourceCard } from '@/components/ResourceCard';
import { Modal } from '@/components/Modal';
import { ResourceType } from '@/lib/types';
import { useRouter } from 'next/navigation';

import ProtectedRoute from '@/components/ProtectedRoute';

export default function ResourcesPage() {
  const { currentUser, resources, addResource } = useApp();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<ResourceType | 'all'>('all');
  const [minCapacity, setMinCapacity] = useState(0);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '', type: 'classroom' as ResourceType, building: '', location: '',
    capacity: 0, status: 'available' as any, features: '', description: '', requiresApproval: false
  });

  const filteredResources = resources.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || r.type === selectedType;
    const matchesCapacity = r.capacity >= minCapacity;
    const matchesStatus = showAvailableOnly ? r.status === 'available' : true;
    return matchesSearch && matchesType && matchesCapacity && matchesStatus;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addResource({
      ...formData,
      features: formData.features.split(',').map(f => f.trim()).filter(Boolean)
    });
    setIsAddModalOpen(false);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Resource Catalog</h1>
              <p className="text-gray-600 mt-1">Discover and book campus facilities and equipment.</p>
            </div>
            {currentUser && (currentUser.role === 'facility_staff' || currentUser.role === 'administrator') && (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Add New Resource
              </button>
            )}
          </div>

          <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              minCapacity={minCapacity}
              onCapacityChange={setMinCapacity}
              showAvailableOnly={showAvailableOnly}
              onAvailabilityChange={setShowAvailableOnly}
            />
          </div>

          <p className="text-sm text-gray-500 mb-4">Showing {filteredResources.length} of {resources.length} resources</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map(resource => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onClick={() => router.push(`/resources/${resource.id}`)}
              />
            ))}
          </div>

          <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Resource" size="lg">
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full border rounded-lg p-2">
                    <option value="classroom">Classroom</option>
                    <option value="computer_lab">Computer Lab</option>
                    <option value="seminar_hall">Seminar Hall</option>
                    <option value="sports_ground">Sports Ground</option>
                    <option value="portable_equipment">Portable Equipment</option>
                    <option value="auditorium">Auditorium</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Building</label>
                  <input required type="text" value={formData.building} onChange={e => setFormData({...formData, building: e.target.value})} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location / Room</label>
                  <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                  <input required type="number" min="1" value={formData.capacity} onChange={e => setFormData({...formData, capacity: parseInt(e.target.value)})} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full border rounded-lg p-2">
                    <option value="available">Available</option>
                    <option value="in_use">In Use</option>
                    <option value="under_maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Features (comma separated)</label>
                <input type="text" value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} className="w-full border rounded-lg p-2" placeholder="Projector, Whiteboard, WiFi" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border rounded-lg p-2" rows={3} />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="requiresApproval" checked={formData.requiresApproval} onChange={e => setFormData({...formData, requiresApproval: e.target.checked})} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor="requiresApproval" className="text-sm font-medium text-gray-700">Requires manual approval</label>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Add Resource</button>
              </div>
            </form>
          </Modal>
        </main>
      </div>
    </ProtectedRoute>
  );
}
