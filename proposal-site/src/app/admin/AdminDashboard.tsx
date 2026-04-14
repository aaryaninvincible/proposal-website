'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import {
  Heart, LayoutDashboard, Image as ImageIcon, FileText,
  Music, Settings, LogOut, Eye, Trash2, Download,
  ToggleLeft, ToggleRight, ExternalLink, RefreshCw, Menu, X,
  CheckCircle, AlertCircle
} from 'lucide-react';
import { auth, storage } from '@/lib/firebase';
import {
  getSettings, saveSettings, SiteSettings, DEFAULT_SETTINGS,
  getResponses, deleteResponse, subscribeToResponses, SiteResponse
} from '@/lib/firestore';

type Tab = 'dashboard' | 'content' | 'media' | 'music' | 'settings';

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard',   icon: LayoutDashboard },
  { id: 'content',   label: 'Content',     icon: FileText },
  { id: 'media',     label: 'Media',       icon: ImageIcon },
  { id: 'music',     label: 'Music',       icon: Music },
  { id: 'settings',  label: 'Settings',    icon: Settings },
];

type Toast = { type: 'success' | 'error'; msg: string } | null;

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab]             = useState<Tab>('dashboard');
  const [settings, setSettings]   = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [responses, setResponses] = useState<SiteResponse[]>([]);
  const [saving, setSaving]       = useState(false);
  const [toast, setToast]         = useState<Toast>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [responsesError, setResponsesError] = useState<string | null>(null);

  useEffect(() => {
    getSettings().then(setSettings).catch(console.error);
    let unsub = () => {};
    let active = true;
    (async () => {
      try {
        await ensureAuth();
        if (!active) return;
        setResponsesError(null);
        unsub = subscribeToResponses(
          setResponses,
          (err) => {
            const msg = err?.message || 'Failed to load responses.';
            setResponsesError(msg);
            showToast('error', msg);
          }
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setResponsesError(msg);
        showToast('error', msg);
      }
    })();
    return () => {
      active = false;
      unsub();
    };
  }, []);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (type: 'success' | 'error', msg: string) => setToast({ type, msg });

  const handleSave = async () => {
    setSaving(true);
    try {
      await ensureAuth();
      await saveSettings(settings);
      showToast('success', 'Changes saved! ✅');
    } catch (err: unknown) {
      console.error('Save failed:', err);
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
        showToast('error', 'Permission denied — check Firestore rules or log in again.');
      } else {
        showToast('error', `Save failed: ${msg}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    onLogout();
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await ensureAuth();
      const storageRef = ref(storage, `photos/photo_${index}_${Date.now()}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      const updated = [...settings.photos];
      updated[index] = { ...updated[index], url };
      const next = { ...settings, photos: updated };
      setSettings(next);
      await saveSettings({ photos: updated });
      showToast('success', 'Photo uploaded! 📸');
    } catch (err) {
      showToast('error', 'Upload failed — check Firebase Storage rules.');
      console.error(err);
    }
  };

  const handleExport = async () => {
    try {
      await ensureAuth();
      const data = await getResponses();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'responses.json'; a.click();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      showToast('error', `Export failed: ${msg}`);
    }
  };

  const yesCount  = responses.filter(r => r.choice === 'YES').length;
  const noCount   = responses.filter(r => r.choice === 'NO' || r.choice === 'CHILL').length;
  const bfCount   = responses.filter(r => r.choice === 'BEST_FRIEND_DATE').length;
  const withMsg   = responses.filter(r => r.message?.trim()).length;

  const navTo = (t: Tab) => { setTab(t); setSidebarOpen(false); };

  return (
    <div className="min-h-screen flex font-sans" style={{ background: '#0F050A', color: '#FFF8F8' }}>

      {/* ── Toast ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm shadow-lg"
            style={{
              background: toast.type === 'success' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
              border: `1px solid ${toast.type === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
              color: toast.type === 'success' ? '#4ade80' : '#f87171',
            }}
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
          >
            {toast.type === 'success'
              ? <CheckCircle className="w-4 h-4 flex-shrink-0" />
              : <AlertCircle className="w-4 h-4 flex-shrink-0" />
            }
            <span>{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile overlay ─────────────────────────────────────── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar ────────────────────────────────────────────── */}
      <aside
        className="fixed top-0 left-0 h-full z-40 flex flex-col p-4 transition-transform duration-300"
        style={{
          width: '15rem',
          background: 'rgba(20,5,12,0.97)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        {/* Close button (mobile) */}
        <button
          className="self-end mb-2 lg:hidden p-1 rounded-lg opacity-50 hover:opacity-100"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="w-5 h-5" style={{ color: '#E8799A' }} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2.5 px-2 mb-8 mt-1">
          <div className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #9D3D5D, #E8799A)' }}>
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="font-script text-xl" style={{ color: '#E8799A' }}>Admin ❤️</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1">
          {TABS.map(({ id, label, icon: Ic }) => (
            <button key={id} onClick={() => navTo(id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
              style={{
                background: tab === id ? 'rgba(157,61,93,0.25)' : 'transparent',
                color: tab === id ? '#E8799A' : 'rgba(255,248,248,0.55)',
              }}>
              <Ic className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm w-full mt-4 transition-all hover:bg-red-900/20"
          style={{ color: 'rgba(255,248,248,0.4)' }}>
          <LogOut className="w-4 h-4" />Sign Out
        </button>
      </aside>

      {/* ── Desktop sidebar spacer + mobile top bar ─────────────── */}
      <div className="hidden lg:block" style={{ width: '15rem', flexShrink: 0 }}>
        {/* Force sidebar visible on desktop */}
        <style>{`@media (min-width: 1024px) { aside { transform: translateX(0) !important; } }`}</style>
      </div>

      {/* Mobile top bar */}
      <div className="fixed top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 lg:hidden"
        style={{ background: 'rgba(20,5,12,0.97)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg"
          style={{ background: 'rgba(157,61,93,0.2)' }}>
          <Menu className="w-5 h-5" style={{ color: '#E8799A' }} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #9D3D5D, #E8799A)' }}>
            <Heart className="w-3 h-3 text-white" />
          </div>
          <span className="font-script text-lg" style={{ color: '#E8799A' }}>Admin ❤️</span>
        </div>
        <span className="ml-auto text-xs capitalize" style={{ color: 'rgba(255,248,248,0.4)' }}>{tab}</span>
      </div>

      {/* ── Main ───────────────────────────────────────────────── */}
      <main className="flex-1 p-4 lg:p-6 overflow-y-auto pt-16 lg:pt-6">

        {/* DASHBOARD */}
        {tab === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="font-script text-3xl mb-6" style={{ color: '#E8799A' }}>Response Tracker</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Said YES! 💕', value: yesCount, color: '#E8799A' },
                { label: 'Said No 😢',   value: noCount,  color: '#AE8FCE' },
                { label: 'BFF Date 🎉',  value: bfCount,  color: '#9D3D5D' },
                { label: 'With Message', value: withMsg,  color: '#6E528C' },
              ].map((s) => (
                <div key={s.label} className="admin-card p-4 text-center">
                  <p className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-xs" style={{ color: 'rgba(255,248,248,0.5)' }}>{s.label}</p>
                </div>
              ))}
            </div>

            <div className="admin-card overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <h3 className="text-sm font-semibold" style={{ color: 'rgba(255,248,248,0.8)' }}>Response Log</h3>
                <button onClick={handleExport}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(157,61,93,0.2)', color: '#E8799A' }}>
                  <Download className="w-3 h-3" /> Export
                </button>
              </div>
              <div className="overflow-x-auto">
                {responsesError
                  ? <p className="p-8 text-center text-sm" style={{ color: 'rgba(248,113,113,0.8)' }}>
                      {responsesError}
                    </p>
                  : responses.length === 0
                  ? <p className="p-8 text-center text-sm" style={{ color: 'rgba(255,248,248,0.3)' }}>No responses yet. Waiting... 💕</p>
                  : (
                    <table className="w-full text-xs">
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          {['Time', 'Choice', 'Message', 'Device', ''].map(h => (
                            <th key={h} className="px-3 py-3 text-left font-medium"
                              style={{ color: 'rgba(255,248,248,0.4)' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {responses.map((r) => (
                          <tr key={r.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                            <td className="px-3 py-3" style={{ color: 'rgba(255,248,248,0.5)' }}>
                              {r.timestamp?.toDate ? r.timestamp.toDate().toLocaleString() : 'Just now'}
                            </td>
                            <td className="px-3 py-3">
                              <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                                style={{
                                  background: r.choice === 'YES' ? 'rgba(232,121,154,0.2)' : 'rgba(174,143,206,0.2)',
                                  color: r.choice === 'YES' ? '#E8799A' : '#AE8FCE',
                                }}>
                                {r.choice}
                              </span>
                            </td>
                            <td className="px-3 py-3 max-w-[140px] truncate" style={{ color: 'rgba(255,248,248,0.7)' }}>
                              {r.message || '—'}
                            </td>
                            <td className="px-3 py-3 text-xs" style={{ color: 'rgba(255,248,248,0.35)' }}>
                              {r.device?.match(/Mobile|Android|iPhone/) ? '📱' : '💻'}
                            </td>
                            <td className="px-3 py-3">
                              <button onClick={async () => {
                                if (!r.id) return;
                                try {
                                  await ensureAuth();
                                  await deleteResponse(r.id);
                                } catch (err) {
                                  const msg = err instanceof Error ? err.message : String(err);
                                  showToast('error', `Delete failed: ${msg}`);
                                }
                              }}
                                className="opacity-30 hover:opacity-100 transition-opacity text-red-400">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
              </div>
            </div>
          </motion.div>
        )}

        {/* CONTENT */}
        {tab === 'content' && (
          <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <h2 className="font-script text-3xl" style={{ color: '#E8799A' }}>Content Editor</h2>
            <div className="admin-card p-5 space-y-4">
              <h3 className="text-sm font-semibold" style={{ color: 'rgba(255,248,248,0.8)' }}>Hero Section</h3>
              <LabelInput label="Main Title" value={settings.heroTitle}
                onChange={v => setSettings({ ...settings, heroTitle: v })} />
              <LabelInput label="Subtitle" value={settings.heroSubtitle}
                onChange={v => setSettings({ ...settings, heroSubtitle: v })} />
              <LabelInput label="Proposal Question" value={settings.proposalQuestion}
                onChange={v => setSettings({ ...settings, proposalQuestion: v })} />
            </div>

            <div className="admin-card p-5 space-y-4">
              <h3 className="text-sm font-semibold" style={{ color: 'rgba(255,248,248,0.8)' }}>Shayaris & Quotes</h3>
              <LabelTextarea label="Shayari 1 (Urdu/Hindi)" rows={4} value={settings.shayari1}
                onChange={v => setSettings({ ...settings, shayari1: v })} />
              <LabelTextarea label="Shayari 2 (English)" rows={3} value={settings.shayari2}
                onChange={v => setSettings({ ...settings, shayari2: v })} />
              <LabelTextarea label="Shayari 3 (Urdu/Hindi)" rows={4} value={settings.shayari3}
                onChange={v => setSettings({ ...settings, shayari3: v })} />
            </div>

            <div className="admin-card p-5 space-y-4">
              <h3 className="text-sm font-semibold" style={{ color: 'rgba(255,248,248,0.8)' }}>Response Messages</h3>
              <LabelTextarea label="YES Message 🎉" rows={2} value={settings.yesMessage}
                onChange={v => setSettings({ ...settings, yesMessage: v })} />
              <LabelTextarea label="NO (1st time)" rows={3} value={settings.noMessage1}
                onChange={v => setSettings({ ...settings, noMessage1: v })} />
              <LabelTextarea label="NO (2nd time)" rows={2} value={settings.noMessage2}
                onChange={v => setSettings({ ...settings, noMessage2: v })} />
              <LabelTextarea label="Best Friend Date" rows={2} value={settings.bestFriendMessage}
                onChange={v => setSettings({ ...settings, bestFriendMessage: v })} />
            </div>
            <SaveButton saving={saving} onClick={handleSave} />
          </motion.div>
        )}

        {/* MEDIA */}
        {tab === 'media' && (
          <motion.div key="media" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <h2 className="font-script text-3xl" style={{ color: '#E8799A' }}>Photo Manager</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {settings.photos.map((photo, i) => (
                <div key={i} className="admin-card p-4 space-y-3">
                  <div className="w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center"
                    style={{ background: 'rgba(232,121,154,0.1)' }}>
                    {photo.url
                      ? <img src={photo.url} alt={photo.caption} className="object-cover w-full h-full" />
                      : <div className="text-center">
                          <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-20" style={{ color: '#E8799A' }} />
                          <p className="text-xs opacity-30">No photo</p>
                        </div>
                    }
                  </div>
                  <input className="admin-input text-xs" value={photo.caption}
                    placeholder="Caption..."
                    onChange={e => {
                      const updated = [...settings.photos];
                      updated[i] = { ...updated[i], caption: e.target.value };
                      setSettings({ ...settings, photos: updated });
                    }} />
                  <label className="btn-rose text-xs py-2 px-4 text-center block cursor-pointer w-full">
                    Upload Photo
                    <input type="file" accept="image/*" className="hidden"
                      onChange={e => handlePhotoUpload(e, i)} />
                  </label>
                </div>
              ))}
            </div>
            <SaveButton saving={saving} onClick={handleSave} />
          </motion.div>
        )}

        {/* MUSIC */}
        {tab === 'music' && (
          <motion.div key="music" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <h2 className="font-script text-3xl" style={{ color: '#E8799A' }}>Music Manager</h2>
            <div className="admin-card p-5 space-y-5">
              <div className="space-y-2">
                <label className="text-xs" style={{ color: 'rgba(255,248,248,0.5)' }}>Music Source</label>
                <div className="flex gap-3 flex-wrap">
                  {(['youtube', 'audio'] as const).map(type => (
                    <button key={type} onClick={() => setSettings({ ...settings, musicType: type })}
                      className="px-4 py-2 rounded-full text-xs transition-all capitalize"
                      style={{
                        background: settings.musicType === type ? 'rgba(157,61,93,0.3)' : 'transparent',
                        color: settings.musicType === type ? '#E8799A' : 'rgba(255,248,248,0.4)',
                        border: `1px solid ${settings.musicType === type ? 'rgba(232,121,154,0.4)' : 'rgba(255,255,255,0.06)'}`,
                      }}>
                      {type === 'youtube' ? '▶ YouTube' : '🎵 Audio URL'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs" style={{ color: 'rgba(255,248,248,0.5)' }}>
                  {settings.musicType === 'youtube'
                    ? 'YouTube Embed URL (?autoplay=1&loop=1&playlist=VIDEO_ID)'
                    : 'Direct Audio URL (.mp3)'}
                </label>
                <input className="admin-input text-sm" value={settings.musicUrl}
                  onChange={e => setSettings({ ...settings, musicUrl: e.target.value })}
                  placeholder="https://www.youtube.com/embed/..." />
              </div>

              {settings.musicUrl && (
                <a href={settings.musicUrl.replace('/embed/', '/watch?v=')} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs opacity-60 hover:opacity-100 transition-opacity"
                  style={{ color: '#E8799A' }}>
                  <ExternalLink className="w-3 h-3" /> Preview on YouTube
                </a>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-sm" style={{ color: 'rgba(255,248,248,0.7)' }}>Enable Music</span>
                <button onClick={() => setSettings({ ...settings, enableMusic: !settings.enableMusic })}>
                  {settings.enableMusic
                    ? <ToggleRight className="w-7 h-7" style={{ color: '#E8799A' }} />
                    : <ToggleLeft className="w-7 h-7 opacity-30" style={{ color: '#E8799A' }} />
                  }
                </button>
              </div>
            </div>
            <SaveButton saving={saving} onClick={handleSave} />
          </motion.div>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && (
          <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <h2 className="font-script text-3xl" style={{ color: '#E8799A' }}>Feature Toggles</h2>
            <div className="admin-card p-5 space-y-5">
              {[
                { key: 'enableHeartRain', label: '💕 Heart Rain Animation' },
                { key: 'enableConfetti',  label: '🎉 Confetti on Yes' },
                { key: 'enableMusic',     label: '🎵 Background Music' },
                { key: 'enableSparkles',  label: '✨ Click Sparkle Effects' },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'rgba(255,248,248,0.75)' }}>{label}</span>
                  <button onClick={() => setSettings({ ...settings, [key]: !settings[key as keyof SiteSettings] })}>
                    {settings[key as keyof SiteSettings]
                      ? <ToggleRight className="w-7 h-7" style={{ color: '#E8799A' }} />
                      : <ToggleLeft className="w-7 h-7 opacity-30" style={{ color: '#E8799A' }} />
                    }
                  </button>
                </div>
              ))}
            </div>

            <div className="admin-card p-5 space-y-3">
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'rgba(255,248,248,0.8)' }}>Quick Actions</h3>
              <a href="/" target="_blank"
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl transition-all w-full"
                style={{ background: 'rgba(157,61,93,0.2)', color: '#E8799A' }}>
                <Eye className="w-4 h-4" /> Preview Public Site
              </a>
              <button onClick={handleExport}
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl transition-all w-full"
                style={{ background: 'rgba(110,82,140,0.2)', color: '#AE8FCE' }}>
                <Download className="w-4 h-4" /> Export All Responses
              </button>
            </div>
            <SaveButton saving={saving} onClick={handleSave} />
          </motion.div>
        )}
      </main>
    </div>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

async function ensureAuth() {
  const user = auth.currentUser;
  if (!user) throw new Error('Not authenticated. Please sign in again.');
  await user.getIdToken(true);
}

function LabelInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs" style={{ color: 'rgba(255,248,248,0.5)' }}>{label}</label>
      <input className="admin-input" value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

function LabelTextarea({ label, value, onChange, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; rows?: number;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs" style={{ color: 'rgba(255,248,248,0.5)' }}>{label}</label>
      <textarea className="admin-input resize-y" rows={rows} value={value}
        onChange={e => onChange(e.target.value)} />
    </div>
  );
}

function SaveButton({ saving, onClick }: { saving: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={saving}
      className="btn-rose px-8 py-3 text-sm flex items-center gap-2">
      {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : null}
      {saving ? 'Saving...' : '💾 Save Changes'}
    </button>
  );
}
