import React, { useEffect, useState } from 'react';
import { Users, CheckCircle, XCircle, Clock, Mail, FileText, ExternalLink, BrainCircuit } from 'lucide-react';
import API from '../api/axios';
import ATSBadge  from '../components/ATSBadge'

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // The Interceptor now handles the headers automatically!
        const res = await API.get('/applications/recruiter'); 
        setApplications(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          // Logic: If unauthorized, force them to login again
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        }
        console.error("Error fetching applications", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const handleCheckScore = async (id) => {
    try {
      // 1. Optional: Visual feedback that it's loading
      console.log("Analyzing application:", id);
      
      // 2. Make the API call
      const res = await API.get(`/applications/ats/${id}`); 
      
      // 3. Update the local state
      // res.data.score comes from the backend JSON { score: 85, summary: "..." }
      setApplications(prevApps => prevApps.map(app => 
        app._id === id ? { ...app, atsScore: res.data.score } : app
      ));
  
      alert(`Analysis Complete! Match Score: ${res.data.score}%`);
    } catch (err) {
      console.error("AI Analysis failed:", err);
      alert("AI Analysis failed. Make sure your Gemini API Key is valid in the .env file.");
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/applications/status/${id}`, { status });
      setApplications(applications.map(app => 
        app._id === id ? { ...app, status } : app
      ));
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Applicant Tracker</h1>
            <p className="text-gray-500 font-medium">Manage and review job applications</p>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <Users className="text-blue-600" />
            <span className="text-xl font-bold">{applications.length} Total</span>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-5 font-bold text-gray-600">Candidate</th>
                <th className="p-5 font-bold text-gray-600">Job Role</th>
                <th className="p-5 font-bold text-gray-600">Applied Date</th>
                <th className="p-5 font-bold text-gray-600">Status</th>
                <th className="p-5 font-bold text-gray-600">Resume</th>
                <th className="p-5 font-bold text-gray-600 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="6" className="p-10 text-center text-gray-400 font-medium">Loading applications...</td></tr>
              ) : applications.length === 0 ? (
                <tr><td colSpan="6" className="p-10 text-center text-gray-400 font-medium">No applications yet.</td></tr>
              ) : (
                applications.map((app) => (
                  <tr key={app._id} className="hover:bg-gray-50/50 transition">
                    <td className="p-5">
                      <div className="font-bold text-gray-900">{app.applicant?.name}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Mail size={14}/> {app.applicant?.email}
                      </div>
                    </td>
                    <td className="p-5 font-semibold text-gray-700">{app.job?.title}</td>

                    {/* --- NEW ATS COLUMN INTEGRATED HERE --- */}
                    <td className="p-5 text-center">
                      {app.atsScore ? (
                        <ATSBadge score={app.atsScore} />
                      ) : (
                        <button 
                          onClick={() => handleCheckScore(app._id)}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-xs font-bold transition"
                        >
                          <BrainCircuit size={14} />
                          Check Score
                        </button>
                      )}
                    </td>

                    <td className="p-5 text-gray-500">
                      <div className="flex items-center gap-1.5 text-sm">
                        <Clock size={14}/> {new Date(app.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-5">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        app.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                        app.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    {/* FIXED RESUME COLUMN */}
                    <td className="p-5">
                      {app.resume ? (
                        <a 
                          href={app.resume} // Direct Cloudinary link
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-bold transition-colors"
                        >
                          <FileText size={18} />
                          <span>CV</span>
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className="text-gray-300 italic text-xs">No File</span>
                      )}
                    </td>
                    <td className="p-5">
                      <div className="flex justify-center gap-2">
                        <button 
                          onClick={() => handleStatusUpdate(app._id, 'accepted')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition"
                          title="Accept Candidate"
                        >
                          <CheckCircle size={22} />
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(app._id, 'rejected')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition"
                          title="Reject Candidate"
                        >
                          <XCircle size={22} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;