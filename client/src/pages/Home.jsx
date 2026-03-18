import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Rocket, 
  ShieldCheck, 
  Zap, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Search, 
  MapPin, 
  UserCheck, 
  Briefcase 
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirects to jobs page with search parameters
    navigate(`/jobs?search=${searchQuery}&location=${location}`);
  };

  return (
    <div className="bg-white text-slate-900 font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-slate-900 pt-24 pb-44 overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-4 py-2 rounded-full text-blue-400 text-sm font-bold tracking-wide">
                <ShieldCheck size={16} /> <span>Secure & Verified Job Marketplace</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
                The Professional Way to <span className="text-blue-500">Get Hired.</span>
              </h1>

              {/* --- SEARCH BAR --- */}
              <form 
                onSubmit={handleSearch}
                className="bg-white p-2 rounded-[24px] shadow-2xl flex flex-col md:flex-row items-center gap-2 max-w-2xl border border-slate-700/50"
              >
                <div className="flex items-center gap-3 px-4 py-3 flex-1 w-full border-b md:border-b-0 md:border-r border-gray-100">
                  <Search className="text-blue-600" size={22} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Job title or keyword" 
                    className="bg-transparent border-none outline-none text-slate-900 font-semibold w-full placeholder:text-slate-400"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 py-3 flex-1 w-full">
                  <MapPin className="text-blue-600" size={22} />
                  <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location / Remote" 
                    className="bg-transparent border-none outline-none text-slate-900 font-semibold w-full placeholder:text-slate-400"
                  />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-700 transition-all w-full md:w-auto shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                  Search
                </button>
              </form>

              <div className="flex items-center gap-4 text-slate-400 text-sm font-medium">
                <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Popular:</span>
                <span className="hover:text-blue-400 cursor-pointer transition underline decoration-slate-700">Remote</span>
                <span className="hover:text-blue-400 cursor-pointer transition underline decoration-slate-700">Software Engineer</span>
                <span className="hover:text-blue-400 cursor-pointer transition underline decoration-slate-700">Design</span>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-[40px] overflow-hidden border-[12px] border-slate-800 shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="Professional Team" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Trust Badge */}
              <div className="absolute top-10 -left-10 bg-white p-5 rounded-3xl shadow-2xl border border-gray-100 flex items-center gap-4 z-20 animate-bounce-slow">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600"><UserCheck size={28}/></div>
                <div>
                  <p className="text-slate-900 font-black text-lg">Verified Talent</p>
                  <p className="text-slate-500 text-xs font-bold uppercase">Industry Standard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- TRUSTED BY SECTION --- */}
      <section className="py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-12">Empowering teams at world-class companies</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
            <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-slate-900"><Building2 size={24}/>GOOGLE</div>
            <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-slate-900"><Building2 size={24}/>AMAZON</div>
            <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-slate-900"><Building2 size={24}/>NETFLIX</div>
            <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-slate-900"><Building2 size={24}/>META</div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS SECTION --- */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Workflow
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-20 tracking-tight">How HireHub Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {/* Steps with connector lines for desktop could be added here */}
            <div className="space-y-6">
              <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center mx-auto text-blue-600 border border-gray-100">
                <Briefcase size={28} />
              </div>
              <h4 className="text-xl font-bold">1. Find Your Role</h4>
              <p className="text-slate-500 text-sm leading-relaxed px-4">Use our advanced filters to find the perfect match for your career aspirations.</p>
            </div>

            <div className="space-y-6">
              <div className="w-16 h-16 bg-blue-600 shadow-xl shadow-blue-200 rounded-2xl flex items-center justify-center mx-auto text-white">
                <Zap size={28} />
              </div>
              <h4 className="text-xl font-bold">2. Quick Apply</h4>
              <p className="text-slate-500 text-sm leading-relaxed px-4">Submit your professional profile and resume with just a single click to any job.</p>
            </div>

            <div className="space-y-6">
              <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center mx-auto text-green-600 border border-gray-100">
                <CheckCircle2 size={28} />
              </div>
              <h4 className="text-xl font-bold">3. Get Hired</h4>
              <p className="text-slate-500 text-sm leading-relaxed px-4">Communicate directly with recruiters and start your journey at your new company.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[60px] p-12 lg:p-24 relative overflow-hidden text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>
          
          <div className="space-y-6 relative z-10 lg:max-w-xl">
            <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Ready to take the <br/> <span className="text-blue-500">Next Step?</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium">
              Join thousands of others who found their professional homes through our platform.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all shadow-2xl">
              Create Free Account
            </Link>
            <Link to="/jobs" className="bg-slate-800 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-slate-700 transition-all border border-slate-700">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;