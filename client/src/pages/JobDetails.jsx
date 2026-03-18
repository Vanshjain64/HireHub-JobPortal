import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, DollarSign, CheckCircle, ArrowLeft, Send, FileText } from 'lucide-react';
import API from '../api/axios';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resume, setResume] = useState(null); // File state
  const [uploading, setUploading] = useState(false); // FIXED: Added missing state
  
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const res = await API.get('/jobs/all');
        const foundJob = res.data.find(j => j._id === id);
        setJob(foundJob);
      } catch (err) {
        console.error("Error loading job details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  const handleApply = async (e) => {
    if (!user) {
      alert("Please login to apply!");
      return navigate('/login');
    }

    if (!resume) {
      alert("Please upload your resume (PDF) first.");
      return;
    }

    try {
      setUploading(true);

      // Prepare Multipart Form Data for Cloudinary
      const formData = new FormData();
      formData.append('jobId', id);
      formData.append('resume', resume); // Key must match backend upload.single('resume')

      await API.post('/applications/apply', formData);

      alert("Applied successfully with resume! 🚀");
      setResume(null); 
    } catch (err) {
      console.error("Apply Error:", err.response?.data);
      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
        navigate('/login');
      } else {
        alert(err.response?.data?.message || "Failed to apply.");
      }
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-bold text-gray-500">Loading Job Information...</div>;
  if (!job) return <div className="p-20 text-center font-bold text-red-500">Job not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold mb-6 transition"
        >
          <ArrowLeft size={20} /> Back to Search
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
              <p className="text-xl text-blue-600 font-semibold">{job.company}</p>
              <div className="flex gap-4 mt-3 text-gray-500 font-medium">
                <span className="flex items-center gap-1"><MapPin size={18}/> {job.location}</span>
                <span className="flex items-center gap-1"><DollarSign size={18}/> {job.salary}</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-8 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-left">Job Description</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line text-left">
                {job.description}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-left">Key Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {job.requirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <CheckCircle className="text-green-500" size={20} />
                    <span className="font-semibold text-gray-700">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RESUME UPLOAD SECTION */}
             {/* RESUME UPLOAD SECTION */}
{user?.role === 'candidate' && (
  <div className="mt-10 p-6 bg-blue-50 rounded-2xl border-2 border-dashed border-blue-200">
    <div className="flex items-center gap-2 mb-4 text-blue-900">
      <FileText size={20} />
      <h3 className="text-lg font-bold">Submit Your Application</h3>
    </div>

    {/* If NO resume is selected, show the upload input */}
    {!resume ? (
      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setResume(e.target.files[0])}
        className="block w-full text-sm text-slate-500 mb-4
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-bold
          file:bg-blue-600 file:text-white
          hover:file:bg-blue-700 transition-all cursor-pointer"
      />
    ) : (
      /* If resume IS selected, show the file name and the Remove button */
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-blue-100 mb-4 shadow-sm">
        <div className="flex items-center gap-3 overflow-hidden">
          <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
          <span className="text-sm text-blue-900 font-bold truncate">
            {resume.name}
          </span>
        </div>
        <button
          onClick={() => setResume(null)}
          className="text-xs font-bold text-red-500 hover:text-red-700 bg-red-50 px-3 py-1 rounded-lg transition-all border border-red-100"
        >
          Remove
        </button>
      </div>
    )}

    <button
      onClick={handleApply}
      disabled={uploading}
      className={`w-full py-4 rounded-2xl font-bold text-white transition-all flex justify-center items-center gap-2
        ${uploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'}`}
    >
      {uploading ? "Uploading to Cloudinary..." : <><Send size={18} /> Apply Now</>}
    </button>
  </div>
)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;