import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Building, 
  Calendar, 
  GraduationCap, 
  ExternalLink,
  Home,
  ChevronRight,
  FileText,
  Clock,
  Users,
  DollarSign
} from 'lucide-react';
import { admissionsData } from '../data/admissionsData';

const AdmissionDetailsPage = () => {
  const { id } = useParams();
  const admission = admissionsData.find(a => a.id === id);

  if (!admission) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Admission Not Found</h2>
          <Link 
            to="/admission"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Admissions
          </Link>
        </div>
      </div>
    );
  }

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
      {/* Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link 
              to="/"
              className="flex items-center hover:text-blue-600 transition-colors"
            >
              <Home className="h-4 w-4 mr-1" />
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link 
              to="/admission"
              className="hover:text-blue-600 transition-colors"
            >
              Admissions
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-800 font-medium truncate">{admission.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/admission"
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Admissions</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{admission.title}</h1>
              <div className="flex items-center space-x-2 mb-2">
                <Building className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">{admission.university}</span>
              </div>
              <p className="text-gray-600 mb-3">{admission.organization}</p>
              <div className="flex items-center space-x-2 mb-4">
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${getStatusColor(admission.status)}`}>
                  {admission.status}
                </span>
                <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                  {admission.category}
                </span>
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                  {admission.courseType}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Seats</p>
                    <p className="font-semibold text-gray-800">{admission.seats}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Application Fee</p>
                    <p className="font-semibold text-gray-800">{admission.fees}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" />
                Eligibility / Qualification
              </h2>
              <p className="text-gray-700 leading-relaxed">{admission.eligibility}</p>
            </div>

            {/* Important Dates */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Important Dates
              </h2>
              <div className="space-y-3">
                {admission.importantDates.map((date, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                    date.highlight ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                  }`}>
                    <span className="font-medium text-gray-800">{date.label}</span>
                    <span className={`font-semibold ${date.highlight ? 'text-yellow-800' : 'text-gray-700'}`}>
                      {date.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selection Method */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Selection Method</h2>
              <ul className="space-y-2">
                {admission.selectionMethod.map((method, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admission Process */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Admission Process</h2>
              <div className="space-y-3">
                {admission.admissionProcess.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded-full min-w-[24px] h-6 flex items-center justify-center">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Admission Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Admission Details
              </h2>
              <p className="text-gray-700 leading-relaxed">{admission.details}</p>
            </div>

            {/* Apply Button */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <a
                href={admission.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-3 font-medium text-lg"
              >
                <ExternalLink className="h-6 w-6" />
                <span>Apply for Admission</span>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Course</p>
                  <p className="font-semibold text-gray-800">{admission.courseName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Application Start</p>
                  <p className="font-semibold text-gray-800">{admission.applicationStart}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Application End</p>
                  <p className="font-semibold text-red-600">{admission.applicationEnd}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Seats</p>
                  <p className="font-semibold text-gray-800">{admission.seats}</p>
                </div>
              </div>
            </div>

            {/* Quick Apply */}
            {/* <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-800 mb-1">Apply Now!</h4>
                  <p className="text-sm text-green-700 mb-3">
                    Don't miss the application deadline. Apply now to secure your future.
                  </p>
                  <a
                    href={admission.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium inline-flex items-center space-x-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Apply Now</span>
                  </a>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionDetailsPage;
