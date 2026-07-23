import { useEffect, useState } from "react";
import API from "../api/axios";
import AnalysisCard from "./AnalysisCard";

function DashboardStats() {
  const [stats, setStats] = useState({
    totalResumes: 0,
    averageATS: 0,
    highestATS: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/resume/history");

      const resumes = res.data.resumes || [];

      let total = resumes.length;
      let highest = 0;
      let sum = 0;

      resumes.forEach((resume) => {
        const match = resume.aiAnalysis?.match(/ATS Score:\s*(\d+)/i);

        if (match) {
          const score = Number(match[1]);
          sum += score;

          if (score > highest) {
            highest = score;
          }
        }
      });

      setStats({
        totalResumes: total,
        averageATS: total ? Math.round(sum / total) : 0,
        highestATS: highest,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">

      <AnalysisCard
        title="📄 Total Resumes"
        value={stats.totalResumes}
        color="bg-gradient-to-r from-blue-600 to-blue-400"
      />

      <AnalysisCard
        title="🎯 Average ATS"
        value={`${stats.averageATS}%`}
        color="bg-gradient-to-r from-green-600 to-green-400"
      />

      <AnalysisCard
        title="🏆 Highest ATS"
        value={`${stats.highestATS}%`}
        color="bg-gradient-to-r from-purple-600 to-pink-500"
      />

    </div>
  );
}

export default DashboardStats;