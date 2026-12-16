import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/auth';
import { Hexagon, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginUser(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || "Failed to sign in. Please check your config and credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card w-full max-w-md p-8 md:p-10 rounded-3xl relative z-10 mx-4 shadow-xl"
      >
        <div className="flex justify-center mb-8">
          <div className="bg-primary-500/10 p-3 rounded-2xl text-primary-500 shadow-inner">
            <Hexagon className="w-10 h-10 fill-primary-500/20" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>
        <p className="text-slate-500 dark:text-slate-400 text-center mb-8">Enter your details to access your workspace.</p>

        {error && (
          <div className="mb-6 bg-red-100 dark:bg-red-500/10 border border-red-500 text-red-600 dark:text-red-400 p-3 rounded-xl flex items-start text-sm">
            <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com" 
                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-border focus:border-primary-500 rounded-xl pl-11 pr-4 py-3 text-sm outline-none transition-all shadow-sm focus:ring-4 focus:ring-primary-500/10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative group">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-border focus:border-primary-500 rounded-xl pl-11 pr-4 py-3 text-sm outline-none transition-all shadow-sm focus:ring-4 focus:ring-primary-500/10"
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-xl py-3.5 font-semibold mt-4 shadow-lg shadow-primary-500/30 transition-all flex justify-center items-center group active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 cursor-pointer"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Workspace'}</span>
            {!loading && <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-slate-500 dark:text-slate-400">
          Don't have an account? <Link to="/register" className="font-medium text-primary-500 hover:text-primary-600 transition-colors">Register here</Link>
        </p>
      </motion.div>
    </div>
  );
}
