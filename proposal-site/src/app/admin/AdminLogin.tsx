'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { LockKeyhole, Heart, Eye, EyeOff } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin();
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: 'radial-gradient(ellipse at 30% 20%, rgba(157,61,93,0.15) 0%, #1A0A0F 60%)',
      }}
    >
      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 pulse-glow"
            style={{ background: 'linear-gradient(135deg, #9D3D5D, #E8799A)' }}>
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-script text-3xl" style={{ color: '#E8799A' }}>Admin Panel</h1>
          <p className="font-sans text-xs mt-1" style={{ color: 'rgba(255,248,248,0.5)' }}>
            Secure access only
          </p>
        </div>

        {/* Login form */}
        <form
          onSubmit={handleSubmit}
          className="admin-card p-6 space-y-4"
        >
          <div>
            <label className="font-sans text-xs mb-1.5 block" style={{ color: 'rgba(255,248,248,0.6)' }}>
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@email.com"
              className="admin-input"
            />
          </div>

          <div>
            <label className="font-sans text-xs mb-1.5 block" style={{ color: 'rgba(255,248,248,0.6)' }}>
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPwd ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="admin-input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
              >
                {showPwd
                  ? <EyeOff className="w-4 h-4" style={{ color: '#E8799A' }} />
                  : <Eye className="w-4 h-4" style={{ color: '#E8799A' }} />
                }
              </button>
            </div>
          </div>

          {error && (
            <p className="font-sans text-xs text-red-400">{error}</p>
          )}

          <button
            id="admin-login-btn"
            type="submit"
            disabled={loading}
            className="btn-rose w-full py-3 text-sm flex items-center justify-center gap-2 mt-2"
          >
            <LockKeyhole className="w-4 h-4" />
            {loading ? 'Signing in...' : 'Enter Admin Panel'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
