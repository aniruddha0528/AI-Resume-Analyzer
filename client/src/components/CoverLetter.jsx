import { useEffect, useState } from "react";
import API from "../api/axios";

function CoverLetter() {
  const [resumes, setResumes] = useState([]);
  const [resumeId, setResumeId] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await API.get("/resume/history");
      setResumes(res.data.resumes);
    } catch (err) {
      console.log(err);
    }
  };

  const generateCoverLetter = async () => {
    if (!resumeId) {
      alert("Please select a resume.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter a job description.");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/resume/cover-letter", {
        resumeId,
        jobDescription,
      });

      setCoverLetter(res.data.coverLetter);
    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message || "Failed to generate cover letter."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 mt-8">
      <h2 className="text-3xl font-bold mb-6">
        📄 AI Cover Letter Generator
      </h2>

      <select
        value={resumeId}
        onChange={(e) => setResumeId(e.target.value)}
        className="w-full border rounded-lg p-3 mb-5"
      >
        <option value="">Select Resume</option>

        {resumes.map((resume) => (
          <option key={resume._id} value={resume._id}>
            {resume.originalName}
          </option>
        ))}
      </select>

      <textarea
        rows="8"
        placeholder="Paste Job Description Here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="w-full border rounded-lg p-4"
      />

      <button
        onClick={generateCoverLetter}
        disabled={loading}
        className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold"
      >
        {loading
          ? "Generating..."
          : "Generate Cover Letter"}
      </button>

      {coverLetter && (
        <div className="mt-8">
          <h3 className="text-2xl font-bold mb-4">
            Generated Cover Letter
          </h3>

          <div className="bg-gray-100 rounded-xl p-6 whitespace-pre-wrap max-h-[500px] overflow-y-auto">
            {coverLetter}
          </div>
        </div>
      )}
    </div>
  );
}

export default CoverLetter;