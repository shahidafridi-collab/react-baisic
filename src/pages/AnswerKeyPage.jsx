import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Key, Calendar, Building, FileText } from 'lucide-react';
import { answerKeysData } from '../data/answerKeysData';

const AnswerKeyPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrganization, setSelectedOrganization] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const organizations = ['all', ...Array.from(new Set(answerKeysData.map(key => key.organization)))];
  const categories = ['all', ...Array.from(new Set(answerKeysData.map(key => key.category)))];

  const filteredAnswerKeys = answerKeysData.filter(key => {
    const matchesSearch = key.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         key.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrganization = selectedOrganization === 'all' || key.organization === selectedOrganization;
    const matchesCategory = selectedCategory === 'all' || key.category === selectedCategory;
    return matchesSearch && matchesOrganization && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Coming Soon': return 'bg-blue-100 text-blue-800';
      case 'Updated': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-red-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <Key className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Answer Keys Portal</h1>
          </div>
          <p className="text-red-200">Download official answer keys for government examinations</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by exam name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent pl-10"
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedOrganization}
                onChange={(e) => setSelectedOrganization(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none pr-10"
              >
                <option value="all">All Organizations</option>
                {organizations.slice(1).map(org => (
                  <option key={org} value={org}>{org}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none pr-10"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredAnswerKeys.length} of {answerKeysData.length} answer keys
          </p>
        </div>

        {/* Answer Keys Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredAnswerKeys.map((key) => (
            <Link 
              key={key.id}
              to={`/answer-key/${key.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-red-600 transition-colors">
                    {key.examName}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{key.organization}</p>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{key.department}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(key.status)}`}>
                    {key.status}
                  </span>
                  <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                    {key.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Release Date: {key.releaseDate}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FileText className="h-4 w-4 mr-2" />
                  <span>Exam Date: {key.examDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Click to view details
                </div>
                <span className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                Check Answer Key
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredAnswerKeys.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <Key className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No answer keys found</h3>
              <p>Try adjusting your search criteria or check back later for new answer keys.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerKeyPage;
