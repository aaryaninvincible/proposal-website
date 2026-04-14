'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  musicUrl: string;
  musicType: 'youtube' | 'audio';
  enabled: boolean;
}

/**
 * MusicPlayer – handles both YouTube embed and direct audio.
 * Shows a floating pill at the bottom corner with mute toggle.
 */
export default function MusicPlayer({ musicUrl, musicType, enabled }: MusicPlayerProps) {
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (musicType === 'audio' && audioRef.current) {
      audioRef.current.volume = muted ? 0 : 0.5;
    }
  }, [muted, musicType]);

  if (!enabled || !musicUrl) return null;

  return (
    <>
      {/* YouTube hidden iframe */}
      {musicType === 'youtube' && (
        <iframe
          className="hidden"
          src={muted ? musicUrl.replace('autoplay=1', 'autoplay=0') : musicUrl}
          allow="autoplay"
          title="Background Music"
          style={{ width: 0, height: 0, border: 'none' }}
        />
      )}

      {/* Direct Audio */}
      {musicType === 'audio' && (
        <audio ref={audioRef} src={musicUrl} autoPlay loop className="hidden" />
      )}

      {/* Floating music control */}
      <div
        className="fixed bottom-6 right-4 z-50 glass rounded-full px-3 py-2 flex items-center gap-2 shadow-md cursor-pointer select-none"
        style={{ border: '1px solid rgba(218,192,197,0.4)' }}
        onClick={() => setMuted((m) => !m)}
        title={muted ? 'Unmute music' : 'Mute music'}
        id="music-toggle-btn"
      >
        <Music className="w-3.5 h-3.5" style={{ color: '#9D3D5D' }} />
        {muted
          ? <VolumeX className="w-3.5 h-3.5" style={{ color: '#877276' }} />
          : <Volume2 className="w-3.5 h-3.5" style={{ color: '#9D3D5D' }} />
        }
      </div>
    </>
  );
}
