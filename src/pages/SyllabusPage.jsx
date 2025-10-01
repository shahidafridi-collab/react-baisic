import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Filter, Calendar, Building, FileText } from 'lucide-react';
import { syllabusData } from '../data/syllabusData';

const SyllabusPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrganization, setSelectedOrganization] = useState('all');
  const [selectedExamType, setSelectedExamType] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const organizations = ['all', ...Array.from(new Set(syllabusData.map(s => s.organization)))];
  const examTypes = ['all', ...Array.from(new Set(syllabusData.map(s => s.examType)))];
  const years = ['all', ...Array.from(new Set(syllabusData.map(s => s.year)))];

  const filteredSyllabi = syllabusData.filter(s => {
    const matchesSearch =
      s.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrganization = selectedOrganization === 'all' || s.organization === selectedOrganization;
    const matchesExamType = selectedExamType === 'all' || s.examType === selectedExamType;
    const matchesYear = selectedYear === 'all' || s.year === selectedYear;
    return matchesSearch && matchesOrganization && matchesExamType && matchesYear;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <BookOpen className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Examination Syllabus</h1>
          </div>
          <p className="text-blue-200">Download detailed syllabus for government examinations</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by exam name..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-10"
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedOrganization}
                onChange={e => setSelectedOrganization(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none pr-10"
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
                value={selectedExamType}
                onChange={e => setSelectedExamType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none pr-10"
              >
                <option value="all">All Exam Types</option>
                {examTypes.slice(1).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedYear}
                onChange={e => setSelectedYear(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none pr-10"
              >
                <option value="all">All Years</option>
                {years.slice(1).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredSyllabi.length} of {syllabusData.length} syllabi
          </p>
        </div>

        {/* Syllabus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredSyllabi.map(syllabus => (
            <Link
              key={syllabus.id}
              to={`/syllabus/${syllabus.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                    {syllabus.examName}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{syllabus.organization}</p>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{syllabus.department}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className="bg-teal-100 text-teal-800 text-xs font-medium px-2 py-1 rounded-full">
                    {syllabus.examType}
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                    {syllabus.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Year: {syllabus.year}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FileText className="h-4 w-4 mr-2" />
                  <span>Updated: {syllabus.lastUpdated}</span>
                </div>
              </div>

              {/* Subjects Preview */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Subjects:</h4>
                <div className="flex flex-wrap gap-2">
                  {syllabus.subjects.slice(0, 3).map((subject, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {subject}
                    </span>
                  ))}
                  {syllabus.subjects.length > 3 && (
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      +{syllabus.subjects.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Click to view details
                </div>
                <span className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  View Syllabus
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredSyllabi.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <BookOpen className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No syllabus found</h3>
              <p>Try adjusting your search criteria or check back later for new syllabus.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SyllabusPage;
