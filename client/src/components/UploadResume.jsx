import { useState } from "react";
import API from "../api/axios";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await API.post("/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);

      setFile(null);

      // Refresh dashboard after upload
      window.location.reload();

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        📄 Upload Resume
      </h2>

      <label
        htmlFor="resume"
        className="flex flex-col items-center justify-center border-2 border-dashed border-blue-400 rounded-xl p-10 cursor-pointer hover:bg-blue-50 transition"
      >
        <div className="text-5xl mb-3">📤</div>

        <p className="font-semibold text-lg">
          Click here to choose your Resume
        </p>

        <p className="text-gray-500 mt-2">
          Only PDF files are supported
        </p>

        {file && (
          <p className="mt-5 font-semibold text-green-600">
            ✅ {file.name}
          </p>
        )}

        <input
          id="resume"
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>

      <button
        onClick={uploadResume}
        disabled={loading}
        className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-bold transition"
      >
        {loading ? "Uploading..." : "Upload & Analyze Resume"}
      </button>

    </div>
  );
}

export default UploadResume;