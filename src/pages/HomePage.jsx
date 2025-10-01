import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  CreditCard,
  Bell,
  Briefcase,
  GraduationCap,
  BookOpen,
  Key,
  TrendingUp,
  Download,
  Users,
  Calendar,
  ArrowRight,
  Search,
} from "lucide-react";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // const quickStats = [
  //   { label: "Total Results Published", value: "2,456", icon: TrendingUp },
  //   { label: "Active Notifications", value: "23", icon: Bell },
  //   { label: "Downloads Today", value: "15,432", icon: Download },
  //   { label: "Registered Users", value: "1.2M+", icon: Users },
  // ];

  const latestJobs = [
    { id: "ssc-cgl-2025", title: "SSC CGL 2025", organization: "Staff Selection Commission", date: "18 Jun 2024" },
    { id: "upsc-cse-2025", title: "UPSC Civil Services 2025", organization: "UPSC", date: "14 Feb 2024" },
    { id: "railway-ntpc-2024", title: "Railway NTPC 2024", organization: "RRB", date: "15 Jul 2024" },
    { id: "ibps-po-2024", title: "IBPS PO 2024", organization: "IBPS", date: "01 Aug 2024" },
  ];

  const latestResults = [
    { id: "ssc-CPO-2024-result", title: "ssc-CPO-2024-result", organization: "SSC", date: "08 August 2025" },
    { id: "upsc-cse-2024-result", title: "UPSC CSE 2024 Final Result", organization: "UPSC", date: "12 Jan 2025" },
    { id: "ssc-SG-2024-result", title: "SSC Stenographer Grade C, D Result 2025", organization: "SSC", date: "05 March 2025" },
    { id: "ssc-GD-2024-result", title: "SSC GD Constable Result 2025", organization: "SSC", date: "17 June 2025" },
    {id: "RRB-NTPC",title:"RRB NTPC Graduate Level Result 2025",organization:"RRB",date:"Sep 2025 (Expected)"},
  ];

  const latestAdmitCards = [
    { id: "ssc-cgl-2024", title: "SSC CGL 2024 Admit Card", organization: "SSC", date: "15 Jan 2025" },
    { id: "upsc-cse-2024", title: "UPSC CSE Prelims Admit Card", organization: "UPSC", date: "20 Jan 2025" },
    { id: "gate-2025", title: "GATE 2025 Admit Card", organization: "IIT", date: "10 Feb 2025" },
    { id: "neet-ug-2025", title: "NEET UG 2025 Admit Card", organization: "NTA", date: "25 Apr 2025" },
  ];

  const latestNotifications = [
    { id: "ssc-cgl-2025", title: "SSC CGL 2025 Notification", organization: "SSC", date: "18 Jun 2024" },
    { id: "upsc-cse-2025", title: "UPSC CSE 2025 Notification", organization: "UPSC", date: "14 Feb 2024" },
    { id: "railway-ntpc-2024", title: "Railway NTPC 2024 Notification", organization: "RRB", date: "15 Jul 2024" },
    { id: "gate-2025", title: "GATE 2025 Notification", organization: "IIT", date: "30 Aug 2024" },
  ];

  const latestAdmissions = [
    { id: "iit-jee-advanced-2025", title: "IIT JEE Advanced 2025", organization: "JAB", date: "15 May 2025" },
    { id: "neet-ug-2025-admission", title: "NEET UG 2025 Medical Admissions", organization: "MCC", date: "10 Jun 2025" },
    { id: "cat-2025", title: "CAT 2025 MBA Admissions", organization: "IIM", date: "1 Aug 2025" },
    { id: "du-ug-2025", title: "Delhi University UG 2025", organization: "DU", date: "15 May 2025" },
  ];

  const latestSyllabus = [
    { id: "ssc-cgl-2025", title: "SSC CGL 2025 Syllabus", organization: "SSC", year: "2025" },
    { id: "upsc-cse-2025", title: "UPSC CSE 2025 Syllabus", organization: "UPSC", year: "2025" },
    { id: "railway-ntpc-2025", title: "Railway NTPC 2025 Syllabus", organization: "RRB", year: "2025" },
    { id: "gate-2025", title: "GATE 2025 Syllabus", organization: "IIT", year: "2025" },
  ];

  const answerKeys = [
    { id: "ssc-cgl-2024", title: "SSC CGL 2024 Answer Key", organization: "SSC", date: "20 Jan 2025" },
    { id: "upsc-cse-2024", title: "UPSC CSE 2024 Answer Key", organization: "UPSC", date: "18 Jan 2025" },
    { id: "railway-ntpc-2024", title: "Railway NTPC Answer Key", organization: "RRB", date: "15 Jan 2025" },
    { id: "gate-2025", title: "GATE 2025 Answer Key", organization: "IIT", date: "10 Jan 2025" },
  ];

  const filterData = (data) =>
    data.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.organization.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-white mb-2">SarkariResult Portal</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Your comprehensive destination for government exam results, admit cards, notifications & job opportunities
            </p>
          </div>

          {/* Search Bar */}
          {/* <div className="max-w-lg mx-auto mt-6 relative">
            <input
              type="text"
              placeholder="Search any exam, job, admit card..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 pl-10 rounded-lg text-gray-800 bg-white focus:ring-2 focus:ring-yellow-400 focus:outline-none"
            />
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
          </div> */}

          {/* Mobile Quick Links */}
          <div className="max-w-lg mx-auto mt-3 flex justify-between space-x-2 md:hidden">
            <Link
              to="/"
              className="flex-1 bg-blue-700 text-white text-center py-1.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/results"
              className="flex-1 bg-blue-700 text-white text-center py-1.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
            >
              Results
            </Link>
            <Link
              to="/jobs"
              className="flex-1 bg-blue-700 text-white text-center py-1.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
            >
              Jobs
            </Link>
            <Link
              to="/admit-card"
              className="flex-1 bg-blue-700 text-white text-center py-1.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
            >
              Admit Card
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="container mx-auto px-4 py-8">
        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                  </div>
                  <Icon className="h-8 w-8 text-blue-500" />
                </div>
              </div>
            );
          })}
        </div> */}

        {/* Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Section title="Latest Jobs" icon={<Briefcase className="h-6 w-6 mr-2 text-purple-600" />} link="/jobs" data={filterData(latestJobs)} buttonColor="bg-purple-600 hover:bg-purple-700" buttonText="Apply Online" />
          <Section title="Latest Results" icon={<FileText className="h-6 w-6 mr-2 text-blue-600" />} link="/results" data={filterData(latestResults)} buttonColor="bg-blue-600 hover:bg-blue-700" buttonText="Check Result" />
          <Section title="Latest Admit Cards" icon={<CreditCard className="h-6 w-6 mr-2 text-green-600" />} link="/admit-card" data={filterData(latestAdmitCards)} buttonColor="bg-green-600 hover:bg-green-700" buttonText="Get Admit Card" />
         
          <Section title="Latest Admissions" icon={<GraduationCap className="h-6 w-6 mr-2 text-indigo-600" />} link="/admission" data={filterData(latestAdmissions)} buttonColor="bg-indigo-600 hover:bg-indigo-700" buttonText="View Details" />
          <Section title="Latest Syllabus" icon={<BookOpen className="h-6 w-6 mr-2 text-teal-600" />} link="/syllabus" data={filterData(latestSyllabus)} isSyllabus buttonColor="bg-teal-600 hover:bg-teal-700" buttonText="View Syllabus" />
          <Section title="Answer Keys" icon={<Key className="h-6 w-6 mr-2 text-red-600" />} link="/answer-key" data={filterData(answerKeys)} buttonColor="bg-red-600 hover:bg-red-700" buttonText="View Answer Keys" />
        </div>
      </div>
    </div>
  );
};

// Section Component
const Section = ({ title, icon, link, data, isSyllabus, buttonColor, buttonText }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-bold text-gray-800 flex items-center">
        {icon}
        {title}
      </h2>
      <Link to={link} className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
        View All <ArrowRight className="h-4 w-4 ml-1" />
      </Link>
    </div>
    <div className="space-y-4">
      {data.length > 0 ? (
        data.map((item) => (
          <Link
            key={item.id}
            to={`${link}/${item.id}`}
            className="block border-l-4 border-blue-300 pl-2 hover:bg-gray-50 transition-colors rounded group"
          >
            <div className="grid items-center" >
              <h4 className="font-semibold text-gray-700 mb-[6px] ">{item.title}</h4>
            {/* <div className="flex items-center text-xs text-gray-500 mb-2">
              <Calendar className="h-3 w-3 mr-1" />
              {isSyllabus ? `Year: ${item.year}` : item.date}
            </div> */}
            {/* <span className={`inline-block ${buttonColor} text-white text-xs font-medium px-3 py-1 rounded-md`}>
              {buttonText}
            </span> */}

            </div>
           
          </Link>
        ))
      ) : (
        <p className="text-gray-500 text-sm">No records found.</p>
      )}
    </div>
  </div>
);

export default HomePage;
