import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

import DashboardStats from "../components/DashboardStats";
import ATSChart from "../components/ATSChart";
import ATSAnalytics from "../components/ATSAnalytics";
import UploadResume from "../components/UploadResume";
import JobMatcher from "../components/JobMatcher";
import CoverLetter from "../components/CoverLetter";
import ResumeHistory from "../components/ResumeHistory";

function Dashboard() {
  const { user, logout } = useAuth();

  const [latestScore, setLatestScore] = useState(0);

  useEffect(() => {
    fetchLatestATS();
  }, []);

  const fetchLatestATS = async () => {
    try {
      const res = await API.get("/resume/history");

      const resumes = res.data.resumes || [];

      if (resumes.length > 0) {
        const latestResume = resumes[0];

        const match = latestResume.aiAnalysis?.match(
          /ATS Score:\s*(\d+)/i
        );

        if (match) {
          setLatestScore(Number(match[1]));
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="bg-white shadow-xl rounded-2xl p-8 flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-blue-700">
              AI Resume Analyzer
            </h1>

            <p className="mt-3 text-gray-600 text-lg">
              Welcome,{" "}
              <span className="font-semibold">
                {user?.fullName}
              </span>
            </p>

            <p className="text-gray-500">
              {user?.email}
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
          >
            Logout
          </button>
        </div>

        {/* Stats + ATS Chart */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <DashboardStats />
          </div>

          <ATSChart score={latestScore} />
        </div>

        {/* ATS Analytics */}
        <ATSAnalytics />

        {/* Upload Resume */}
        <div className="mt-8">
          <UploadResume />
        </div>

        {/* Job Matcher */}
        <div className="mt-8">
          <JobMatcher />
        </div>

        {/* Cover Letter Generator */}
        <div className="mt-8">
          <CoverLetter />
        </div>

        {/* Resume History */}
        <div className="mt-8">
          <ResumeHistory />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;