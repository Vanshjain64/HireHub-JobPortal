import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, ListChecks, FileText, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const PostJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salary: '',
    requirements: '' // We will split this string into an array later
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Convert requirements string "React, Node" into ["React", "Node"]
      const formattedData = {
        ...formData,
        requirements: formData.requirements.split(',').map(item => item.trim())
      };

      // 2. Get the token from localStorage
      const token = localStorage.getItem('token');

      // 3. Send request with Authorization header
      await API.post('/jobs/post', formattedData, {
        headers: { Authorization: token }
      });

      alert("Job Posted Successfully!");
      navigate('/jobs'); // Go back to job feed
    } catch (error) {
      alert(error.response?.data?.message || "Failed to post job. Are you logged in as a Recruiter?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900">Post a <span className="text-blue-600">New Opening</span></h1>
          <p className="text-gray-500 font-medium">Fill in the details to find your next great hire.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Job Title */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Job Title</label>
                <div className="relative flex items-center">
                  <Briefcase className="absolute left-4 text-gray-400" size={18} />
                  <input 
                    type="text" required placeholder="Software Engineer"
                    className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
              </div>

              {/* Company Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Company</label>
                <div className="relative flex items-center">
                  <div className="absolute left-4 w-5 h-5 bg-blue-100 rounded text-blue-600 flex items-center justify-center text-[10px] font-black">C</div>
                  <input 
                    type="text" required placeholder="Tech Corp"
                    className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Location</label>
                <div className="relative flex items-center">
                  <MapPin className="absolute left-4 text-gray-400" size={18} />
                  <input 
                    type="text" required placeholder="Remote / Mumbai"
                    className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              {/* Salary */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Salary Range</label>
                <div className="relative flex items-center">
                  <DollarSign className="absolute left-4 text-gray-400" size={18} />
                  <input 
                    type="text" placeholder="e.g. $80k - $100k"
                    className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="space-y-1 mt-6">
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Requirements (Comma Separated)</label>
              <div className="relative flex items-center">
                <ListChecks className="absolute left-4 text-gray-400" size={18} />
                <input 
                  type="text" required placeholder="React, Node.js, Tailwind"
                  className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1 mt-6">
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Job Description</label>
              <div className="relative">
                <FileText className="absolute left-4 top-4 text-gray-400" size={18} />
                <textarea 
                  required rows="5" placeholder="Tell us about the role..."
                  className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-4 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all resize-none"
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>
            </div>

            <button 
              type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 mt-8 disabled:opacity-50"
            >
              {loading ? "Posting..." : "Publish Job Post"}
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;