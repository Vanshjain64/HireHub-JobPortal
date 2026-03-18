import React, { useState } from 'react';
import { User, Building2, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Register = () => {
  const [role, setRole] = useState('candidate');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/register', { ...formData, role });
      alert("Registration Successful!");
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 relative overflow-hidden">
      {/* Subtle Background Accents */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-50 to-transparent" />
      
      {/* Main Card */}
      <div className="relative w-full max-w-[500px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-gray-100 overflow-hidden">
        <div className="p-12">
          {/* Header */}
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">
              Create <span className="text-blue-600">Account</span>
            </h2>
            <p className="text-gray-500 mt-3 font-medium">Join thousands of professionals today.</p>
          </div>

          {/* Premium Role Selector */}
          <div className="flex bg-gray-100/50 p-1.5 rounded-2xl mb-8 border border-gray-200/50">
            <button 
              onClick={() => setRole('candidate')}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all duration-300 font-bold ${role === 'candidate' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <User size={18} /> Candidate
            </button>
            <button 
              onClick={() => setRole('recruiter')}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all duration-300 font-bold ${role === 'recruiter' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Building2 size={18} /> Recruiter
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative flex items-center">
                <UserPlus className="absolute left-4 text-gray-400" size={20} />
                <input 
                  type="text" required placeholder="John Doe" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 pl-12 pr-4 py-4 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all placeholder:text-gray-300 font-medium"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-4 text-gray-400" size={20} />
                <input 
                  type="email" required placeholder="john@example.com" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 pl-12 pr-4 py-4 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all placeholder:text-gray-300 font-medium"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-4 text-gray-400" size={20} />
                <input 
                  type="password" required placeholder="••••••••" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 pl-12 pr-4 py-4 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all placeholder:text-gray-300 font-medium"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="group w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 mt-4 disabled:opacity-50 active:scale-[0.98]"
            >
              {loading ? "Registering..." : "Sign Up"}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-gray-400 mt-10 font-semibold text-sm">
            Already a member? <Link to="/login" className="text-blue-600 hover:underline decoration-2 underline-offset-4">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;