import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BriefcaseBusiness, 
  PlusCircle, 
  LogOut, 
  LayoutDashboard, 
  ClipboardList, 
  User 
} from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 py-4 px-8 flex justify-between items-center sticky top-0 z-50 shadow-xl">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/20">
          <BriefcaseBusiness className="text-white" size={22} />
        </div>
        <span className="text-2xl font-black text-white tracking-tighter">
          Hire<span className="text-blue-500">Hub</span>
        </span>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-slate-300 font-bold text-sm uppercase tracking-wider">
        
        {/* CANDIDATE ONLY LINKS */}
        {user?.role === 'candidate' && (
          <>
            <Link to="/jobs" className="hover:text-blue-400 transition-colors">Find Jobs</Link>
            <Link to="/my-applications" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <ClipboardList size={18} />
              My Applications
            </Link>
          </>
        )}
        
        {/* RECRUITER ONLY LINKS */}
        {user?.role === 'recruiter' && (
          <>
            <Link to="/dashboard" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
            
            <Link to="/post-job" className="flex items-center gap-1.5 text-blue-500 hover:text-blue-400 transition-colors">
              <PlusCircle size={18} />
              Post a Job
            </Link>
          </>
        )}
      </div>

      {/* Auth Section */}
      <div className="flex items-center gap-6">
        {user ? (
          <div className="flex items-center gap-6">
            {/* User Profile Info */}
            <Link 
              to="/profile" 
              className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors group"
            >
              <div className="w-9 h-9 bg-slate-800 text-blue-500 rounded-full flex items-center justify-center uppercase border border-slate-700 font-black group-hover:border-blue-500 transition-all">
                {user.name?.charAt(0) || <User size={18} />}
              </div>
              <div className="hidden lg:block leading-tight">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Welcome</p>
                <p className="text-sm font-bold">{user.name}</p>
              </div>
            </Link>

            {/* Logout Button */}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-red-400 hover:text-red-500 font-bold text-sm bg-red-500/10 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-slate-300 hover:text-white font-bold text-sm">
              Login
            </Link>
            <Link to="/register" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-900/40">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;