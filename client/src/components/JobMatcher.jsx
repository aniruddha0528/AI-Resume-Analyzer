import { useEffect, useState } from "react";
import API from "../api/axios";

function JobMatcher() {
  const [resumes, setResumes] = useState([]);
  const [resumeId, setResumeId] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await API.get("/resume/history");

      setResumes(res.data.resumes);

      if (res.data.resumes.length > 0) {
        setResumeId(res.data.resumes[0]._id);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleMatch = async () => {
    if (!resumeId || !jobDescription) {
      alert("Select a resume and enter a Job Description.");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/resume/match", {
        resumeId,
        jobDescription,
      });

      setResult(res.data.analysis);
    } catch (err) {
      console.log(err);
      alert("Matching failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10 bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-2xl font-bold mb-5">
        Job Description Matcher
      </h2>

      <label className="font-semibold">
        Select Resume
      </label>

      <select
        className="w-full border rounded-lg p-3 mt-2 mb-5"
        value={resumeId}
        onChange={(e) => setResumeId(e.target.value)}
      >
        {resumes.map((resume) => (
          <option key={resume._id} value={resume._id}>
            {resume.originalName}
          </option>
        ))}
      </select>

      <label className="font-semibold">
        Paste Job Description
      </label>

      <textarea
        rows="10"
        className="w-full border rounded-lg p-3 mt-2"
        placeholder="Paste Job Description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <button
        onClick={handleMatch}
        disabled={loading}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {loading ? "Analyzing..." : "Analyze Match"}
      </button>

      {result && (
        <div className="mt-8 bg-gray-100 rounded-lg p-5 whitespace-pre-wrap">
          <h3 className="text-xl font-bold mb-3">
            Match Result
          </h3>

          {result}
        </div>
      )}

    </div>
  );
}

export default JobMatcher;