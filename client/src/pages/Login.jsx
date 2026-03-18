import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, LogIn } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await API.post('/login', formData);
      
      // Store the token and user data in LocalStorage for now
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      alert("Login Successful! Welcome back.");
      navigate('/'); // Send to home page
    } catch (error) {
      alert(error.response?.data?.message || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-full h-64 bg-gradient-to-b from-blue-50 to-transparent" />
      
      <div className="relative w-full max-w-[450px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-gray-100 overflow-hidden">
        <div className="p-12">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogIn className="text-blue-600" size={30} />
            </div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">
              Welcome <span className="text-blue-600">Back</span>
            </h2>
            <p className="text-gray-500 mt-3 font-medium">Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-4 text-gray-400" size={20} />
                <input 
                  type="email" required placeholder="john@example.com" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 pl-12 pr-4 py-4 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-bold text-blue-600 hover:underline">Forgot?</button>
              </div>
              <div className="relative flex items-center">
                <Lock className="absolute left-4 text-gray-400" size={20} />
                <input 
                  type="password" required placeholder="••••••••" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 pl-12 pr-4 py-4 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="group w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 mt-4 disabled:opacity-50 active:scale-[0.98]"
            >
              {loading ? "Signing in..." : "Login"}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-gray-400 mt-10 font-semibold text-sm">
            Don't have an account? <Link to="/register" className="text-blue-600 hover:underline decoration-2 underline-offset-4">Register Now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;