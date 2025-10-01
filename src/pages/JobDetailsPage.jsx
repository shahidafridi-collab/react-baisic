import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Building, 
  MapPin, 
  Users, 
  Calendar, 
  GraduationCap, 
  ExternalLink,
  Clock,
  DollarSign,
  CheckCircle,
  FileText,
  Home,
  ChevronRight
} from 'lucide-react';
import { jobsData } from '../data/jobsData';

const JobDetailsPage = () => {
  const { id } = useParams();
  const job = jobsData.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Job Not Found</h2>
          <Link 
            to="/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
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
            <Link to="/" className="flex items-center hover:text-blue-600 transition-colors">
              <Home className="h-4 w-4 mr-1" /> Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/jobs" className="hover:text-blue-600 transition-colors">Jobs</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-800 font-medium truncate">{job.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/jobs" className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors">
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Jobs</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h1>
                  <div className="flex items-center space-x-2 mb-2">
                    <Building className="h-5 w-5 text-gray-500" />
                    <span className="text-gray-700">{job.organization}</span>
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <MapPin className="h-5 w-5 text-gray-500" />
                    <span className="text-gray-700">{job.location}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${getStatusColor(job.status)}`}>{job.status}</span>
                  <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">{job.category}</span>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Vacancies</p>
                    <p className="font-semibold text-gray-800">{job.vacancies}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Salary</p>
                    <p className="font-semibold text-gray-800">{job.salary}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" /> Job Description 
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Department/Organization</h3>
                <p className="text-gray-700">{job.department}</p>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" /> Key Responsibilities
              </h2>
              <ul className="space-y-2">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Selection Process */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Selection Process</h2>
              <div className="space-y-3">
                {job.selectionProcess.map((step, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded-full min-w-[24px] h-6 flex items-center justify-center">{i + 1}</div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Apply Button */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <a href={job.officialLink} target="_blank" rel="noopener noreferrer" className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 font-medium text-lg">
                <ExternalLink className="h-5 w-5" />
                <span>Apply Now - Official Website</span>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Important Dates */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" /> Important Dates
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Application Start</p>
                  <p className="font-semibold text-gray-800">{job.applicationStart}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Application End</p>
                  <p className="font-semibold text-red-600">{job.applicationEnd}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Published Date</p>
                  <p className="font-semibold text-gray-800">{job.publishedDate}</p>
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" /> Eligibility/Qualification
              </h3>
              <p className="text-gray-700">{job.eligibility}</p>
            </div>

            {/* Quick Apply */}
            {/* <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 mb-1">Don't Miss Out!</h4>
                  <p className="text-sm text-blue-700 mb-3">Application deadline is approaching. Apply now to secure your future.</p>
                  <a href={job.officialLink} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium inline-flex items-center space-x-2">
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

export default JobDetailsPage;
