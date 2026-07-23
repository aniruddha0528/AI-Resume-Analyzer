import { useEffect, useState } from "react";
import API from "../api/axios";
import downloadPDF from "../utils/downloadPDF";

function ResumeHistory() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await API.get("/resume/history");
      setResumes(res.data.resumes);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteResume = async (id) => {
    if (!window.confirm("Delete this resume?")) return;

    try {
      await API.delete(`/resume/${id}`);

      setResumes((prev) => prev.filter((r) => r._id !== id));

      alert("Resume deleted successfully!");
    } catch (err) {
      console.log(err);
      alert("Delete failed.");
    }
  };

  const getATSScore = (analysis) => {
    const match = analysis?.match(/ATS Score:\s*(\d+)/i);
    return match ? match[1] : "N/A";
  };

  if (loading) {
    return (
      <div className="mt-10 text-center text-lg">
        Loading Resume History...
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-8">
        📂 Resume History
      </h2>

      {resumes.length === 0 ? (
        <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-6 text-center">
          No resumes uploaded yet.
        </div>
      ) : (
        <div className="space-y-6">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="bg-white shadow-xl rounded-2xl p-6 border hover:shadow-2xl transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">
                    📄 {resume.originalName}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Uploaded:{" "}
                    {new Date(resume.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-green-100 text-green-700 px-5 py-3 rounded-xl font-bold">
                    ATS Score
                  </div>

                  <div className="text-3xl font-bold mt-2 text-green-600">
                    {getATSScore(resume.aiAnalysis)}%
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gray-100 rounded-xl p-5 whitespace-pre-wrap max-h-80 overflow-y-auto">
                {resume.aiAnalysis}
              </div>

              <div className="mt-6 flex gap-4 justify-end">

                <button
                  onClick={() => downloadPDF(resume)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                >
                  📥 Download PDF
                </button>

                <button
                  onClick={() => deleteResume(resume._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
                >
                  🗑 Delete
                </button>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResumeHistory;