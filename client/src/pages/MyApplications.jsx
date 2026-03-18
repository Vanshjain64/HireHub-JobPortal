import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle2, XCircle, Building2, Calendar } from 'lucide-react';
import API from '../api/axios';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyApps = async () => {
      try {
        const token = localStorage.getItem('token');
        // This endpoint fetches applications filtered by the logged-in candidate's ID
        const res = await API.get('/applications/candidate', {
          headers: { Authorization: token }
        });
        setApplications(res.data);
      } catch (err) {
        console.error("Error fetching applications", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyApps();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">My <span className="text-blue-600">Applications</span></h1>
          <p className="text-gray-500 font-medium mt-1">Track the status of your professional journey.</p>
        </div>

        {loading ? (
          <div className="text-center py-20 font-bold text-gray-400">Loading your applications...</div>
        ) : applications.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-[2rem] p-20 text-center">
            <p className="text-gray-400 font-bold text-lg">You haven't applied to any jobs yet.</p>
            <button className="mt-4 text-blue-600 font-bold hover:underline">Browse Jobs</button>
          </div>
        ) : (
          <div className="grid gap-4">
            {applications.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-blue-200 transition-all">
                <div className="flex gap-5 items-center">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-xl">
                    {app.job.company[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{app.job.title}</h2>
                    <div className="flex flex-wrap gap-4 mt-1 text-sm font-semibold text-gray-500">
                      <span className="flex items-center gap-1"><Building2 size={16}/> {app.job.company}</span>
                      <span className="flex items-center gap-1"><Calendar size={16}/> Applied on {new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <span className={`flex items-center gap-2 px-5 py-2 rounded-2xl font-bold text-sm uppercase tracking-tight ${
                    app.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                    app.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {app.status === 'accepted' && <CheckCircle2 size={18} />}
                    {app.status === 'rejected' && <XCircle size={18} />}
                    {app.status === 'pending' && <Clock size={18} />}
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;