import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, GraduationCap, MapPin, Calendar, Building } from 'lucide-react';
import { admissionsData } from '../data/admissionsData';

const AdmissionPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const categories = ['all', ...Array.from(new Set(admissionsData.map(admission => admission.category)))];
  const statuses = ['all', ...Array.from(new Set(admissionsData.map(admission => admission.status)))];

  const filteredAdmissions = admissionsData.filter(admission => {
    const matchesSearch = admission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admission.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admission.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || admission.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || admission.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      case 'Coming Soon': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-indigo-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <GraduationCap className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Admission Portal</h1>
          </div>
          <p className="text-indigo-200">Find admission opportunities in top universities and colleges</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search & Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search admissions by title, university, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent pl-10"
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none pr-10"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none pr-10"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredAdmissions.length} of {admissionsData.length} admissions
          </p>
        </div>

        {/* Admissions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredAdmissions.map((admission) => (
            <Link 
              key={admission.id} 
              to={`/admission/${admission.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-indigo-600 transition-colors">
                    {admission.title}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{admission.university}</p>
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <GraduationCap className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{admission.courseName}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(admission.status)}`}>
                    {admission.status}
                  </span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-1 rounded-full">
                    {admission.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Application Ends: {admission.applicationEnd}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Seats: {admission.seats}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 text-sm line-clamp-3">
                  {admission.details}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Click to view details
                </div>
                <span className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  View Details
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredAdmissions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <GraduationCap className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No admissions found</h3>
              <p>Try adjusting your search criteria or check back later for new opportunities.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdmissionPage;
