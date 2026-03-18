import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BriefcaseBusiness, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  ChevronRight 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/20">
                <BriefcaseBusiness className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">
                Hire<span className="text-blue-500">Hub</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Connecting the world's best talent with the most innovative companies. 
              Your next career move starts here.
            </p>
            <div className="flex gap-5">
              <Github size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
              <Linkedin size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Candidates Column */}
          <div>
            <h4 className="text-white font-bold mb-7 text-sm uppercase tracking-widest">For Candidates</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/jobs" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/profile" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Profile Settings
                </Link>
              </li>
              <li>
                <Link to="/applications" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  My Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Recruiters Column */}
          <div>
            <h4 className="text-white font-bold mb-7 text-sm uppercase tracking-widest">For Employers</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/post-job" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Post a Vacancy
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Recruiter Dashboard
                </Link>
              </li>
              <li>
                <Link to="/register" className="flex items-center gap-2 hover:text-blue-400 transition-all group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Talent Sourcing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-7 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Email Us</p>
                  <p className="text-slate-400">support@hirehub.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-slate-400">123 Career Blvd, Tech City</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} HIREHUB PORTAL. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;