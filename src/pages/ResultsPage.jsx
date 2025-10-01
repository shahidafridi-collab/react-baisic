import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, Filter, Calendar, Building, TrendingUp } from 'lucide-react';
import { resultsData } from '../data/resultsData';

const ResultsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrganization, setSelectedOrganization] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const organizations = ['all', ...Array.from(new Set(resultsData.map(result => result.organization)))];
  const years = ['all', ...Array.from(new Set(resultsData.map(result => result.year)))];

  const filteredResults = resultsData.filter(result => {
    const matchesSearch = result.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrganization = selectedOrganization === 'all' || result.organization === selectedOrganization;
    const matchesYear = selectedYear === 'all' || result.year === selectedYear;
    return matchesSearch && matchesOrganization && matchesYear;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published': return 'bg-green-100 text-green-800';
      case 'Awaited': return 'bg-yellow-100 text-yellow-800';
      case 'Updated': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <FileText className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Examination Results</h1>
          </div>
          <p className="text-blue-200">Check and download your examination results</p>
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-10"
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={selectedOrganization}
                onChange={(e) => setSelectedOrganization(e.target.value)}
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
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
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
            Showing {filteredResults.length} of {resultsData.length} results
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredResults.map((result) => (
            <Link 
              key={result.id}
              to={`/results/${result.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                    {result.examName}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{result.organization}</p>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{result.department}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(result.status)}`}>
                    {result.status}
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                    {result.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Result Date: {result.resultDate}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>Year: {result.year}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Click to view details
                </div>
                <span className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                Check Result
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <FileText className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No results found</h3>
              <p>Try adjusting your search criteria or check back later for new results.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;
