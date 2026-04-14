'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import AdminLogin     from './AdminLogin';
import AdminDashboard from './AdminDashboard';

/**
 * Admin route page – handles auth state and renders login or dashboard.
 * Route: /admin
 */
export default function AdminPage() {
  const [user, setUser]       = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
      if (u) {
        u.getIdToken(true).catch(() => {});
      }
    });
    return () => unsub();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0F050A' }}>
        <div className="text-4xl heartbeat">❤️</div>
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onLogin={() => {}} />;
  }

  return <AdminDashboard onLogout={() => setUser(null)} />;
}
