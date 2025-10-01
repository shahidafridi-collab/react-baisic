import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { admitCardsData } from "../data/admitCardsData";
import {
  Calendar,
  FileText,
  Download,
  Building,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

const AdmitCardDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const admitCard = admitCardsData.find((card) => card.id === id);

  // Redirect if admitCard not found
  useEffect(() => {
    if (!admitCard) {
      navigate("/admit-card", { replace: true });
    }
  }, [admitCard, navigate]);

  if (!admitCard) {
    return null; // blank until redirect
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Back Button */}
          <div className="pb-4">
            <Link
              to="/admit-card"
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Admit Cards</span>
            </Link>
          </div>

          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {admitCard.examName}
            </h1>
            <div className="flex items-center space-x-2 mb-2">
              <Building className="h-5 w-5 text-gray-500" />
              <span className="text-gray-700">{admitCard.organization}</span>
            </div>
            <p className="text-gray-600 mb-3">{admitCard.department}</p>
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              {admitCard.category}
            </span>
          </div>

          {/* Important Dates */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-600" />
              Important Dates
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li>
                <span className="font-medium">Release Date:</span>{" "}
                {admitCard.releaseDate}
              </li>
              <li>
                <span className="font-medium">Exam Date:</span>{" "}
                {admitCard.examDate}
              </li>
              <li>
                <span className="font-medium">Download From:</span>{" "}
                {admitCard.downloadPeriodStart}
              </li>
              <li>
                <span className="font-medium">Download Till:</span>{" "}
                {admitCard.downloadPeriodEnd}
              </li>
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Instructions
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {admitCard.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ul>
          </div>

          {/* Exam Guidelines */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2 text-blue-600" />
              Exam Guidelines
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {admitCard.examGuidelines.map((guideline, index) => (
                <li key={index}>{guideline}</li>
              ))}
            </ul>
          </div>

          {/* Download Links */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Download className="h-5 w-5 mr-2 text-blue-600" />
              Download Links
            </h2>
            <a
              href={admitCard.downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Admit Card
            </a>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Info
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Organization:</strong> {admitCard.organization}
              </li>
              <li>
                <strong>Exam Date:</strong> {admitCard.examDate}
              </li>
              <li>
                <strong>Category:</strong> {admitCard.category}
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">
              Important Notice
            </h3>
            <p className="text-blue-700 text-sm">
              Please carry a valid photo ID proof along with your admit card to
              the exam center.
            </p>
          </div>

          {/* <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Download
            </h3>
            <a
              href={admitCard.downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Download Now
            </a>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default AdmitCardDetailsPage;
