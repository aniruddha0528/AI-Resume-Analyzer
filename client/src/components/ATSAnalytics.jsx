import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function ATSAnalytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/resume/history");

      const resumes = res.data.resumes || [];

      const chartData = resumes
        .slice()
        .reverse()
        .map((resume, index) => {
          const match = resume.aiAnalysis?.match(/ATS Score:\s*(\d+)/i);

          return {
            name: `Resume ${index + 1}`,
            ats: match ? Number(match[1]) : 0,
          };
        });

      setData(chartData);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        📈 ATS Score History
      </h2>

      <ResponsiveContainer width="100%" height={350}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="ats"
            stroke="#2563eb"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default ATSAnalytics;