import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Clock, Search, Filter, X } from 'lucide-react';
import API from '../api/axios';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // Get search params from URL (from the Home page search)
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchKeyword = queryParams.get('search') || "";
  const locationKeyword = queryParams.get('location') || "";

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // Using the dynamic query based on Home page input
        const response = await API.get(`/jobs/all?search=${searchKeyword}&location=${locationKeyword}`);
        setJobs(response.data);
      } catch (error) {
        console.error("Error fetching jobs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [searchKeyword, locationKeyword]); // Re-fetch when URL changes

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      
      {/* --- PROFESSIONAL DARK HEADER --- */}
      <div className="bg-slate-900 pt-16 pb-28 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Current <span className="text-blue-500">Openings</span>
          </h1>
          <p className="text-slate-400 font-medium text-lg">
            {searchKeyword || locationKeyword ? (
              <span>Showing results for "<span className="text-white">{searchKeyword || 'All'}</span>" in <span className="text-white">{locationKeyword || 'Everywhere'}</span></span>
            ) : (
              "Discover your next career move among world-class companies"
            )}
          </p>
          
          {(searchKeyword || locationKeyword) && (
            <button 
              onClick={() => navigate('/jobs')}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-white uppercase tracking-widest bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 transition-all"
            >
              <X size={14} /> Clear Search
            </button>
          )}
        </div>
      </div>

      {/* --- MAIN CONTENT (With Negative Margin overlap) --- */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar - Filters */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/50 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-black uppercase text-xs tracking-widest">
                <Filter size={16} className="text-blue-600" /> Filter Jobs
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 text-sm">Employment Type</h3>
                  <div className="space-y-3">
                    {['Full-time', 'Part-time', 'Remote', 'Internship'].map((type) => (
                      <label key={type} className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-blue-600 transition-colors group">
                        <input type="checkbox" className="w-5 h-5 rounded-lg border-gray-200 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                        <span className="font-semibold text-sm group-hover:translate-x-1 transition-transform">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Job Feed */}
          <div className="lg:col-span-3 space-y-5">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-slate-400 font-bold animate-pulse">Scanning the market...</p>
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-200 shadow-sm">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <Search size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">No Match Found</h3>
                <p className="text-slate-500 mt-2 font-medium">Try broadening your search or clearing filters.</p>
                <button onClick={() => navigate('/jobs')} className="mt-8 text-blue-600 font-bold hover:underline">See all jobs instead</button>
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="group bg-white p-6 md:p-8 rounded-[2.5rem] border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] hover:border-blue-100 transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start md:items-center gap-6">
                      {/* Refined Company Icon */}
                      <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl shrink-0 shadow-lg group-hover:bg-blue-600 transition-colors duration-500">
                        {job.company?.[0] || <Briefcase />}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h2 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                            {job.title}
                          </h2>
                          <span className="hidden sm:inline-block bg-green-50 text-green-600 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider">
                            New
                          </span>
                        </div>
                        <p className="text-blue-600 font-bold text-sm flex items-center gap-1.5 uppercase tracking-wide">
                          {job.company}
                        </p>
                        
                        <div className="flex flex-wrap gap-y-2 gap-x-5 text-sm font-bold text-slate-400 pt-2">
                          <span className="flex items-center gap-1.5"><MapPin size={16} className="text-slate-300" /> {job.location}</span>
                          <span className="flex items-center gap-1.5"><DollarSign size={16} className="text-slate-300" /> {job.salary || "Competitive"}</span>
                          <span className="flex items-center gap-1.5"><Clock size={16} className="text-slate-300" /> {new Date(job.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/job/${job._id}`)} 
                      className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 hover:shadow-blue-200 group-hover:scale-105 active:scale-95 text-sm"
                    >
                      View Opportunity
                    </button>
                  </div>
                  
                  {/* Skill Badges */}
                  <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-slate-50">
                    {job.requirements?.slice(0, 4).map((req, index) => (
                      <span key={index} className="bg-slate-50 text-slate-500 px-4 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-widest border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;