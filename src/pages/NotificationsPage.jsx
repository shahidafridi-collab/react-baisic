import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, Calendar, Building } from 'lucide-react';
import { notificationsData } from '../data/notificationsData';

const NotificationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNotifications = notificationsData.filter(notification => {
    return (
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-green-100 text-green-800';
      case 'Important': return 'bg-red-100 text-red-800';
      case 'General': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-purple-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <Bell className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Notifications Portal</h1>
          </div>
          <p className="text-purple-200">Stay updated with latest recruitment, exams & results</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search notifications by title, department, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent pl-10"
            />
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredNotifications.length} of {notificationsData.length} notifications
          </p>
        </div>

        {/* Notifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredNotifications.map((notification) => (
            <Link 
              key={notification.id} 
              to={`/notifications/${notification.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-purple-600 transition-colors">
                    {notification.title}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-600 text-sm">{notification.department}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(notification.status)}`}>
                    {notification.status}
                  </span>
                  <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded-full">
                    {notification.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Published: {notification.publishedDate}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 text-sm line-clamp-3">
                  {notification.description}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Department: {notification.department}
                </div>
                <span className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  View Details
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <Bell className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No notifications found</h3>
              <p>Try adjusting your search criteria or check back later for new updates.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
