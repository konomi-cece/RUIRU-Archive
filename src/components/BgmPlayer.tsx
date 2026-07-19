/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Pause, SkipForward, ListMusic } from 'lucide-react';
import { BGM_PLAYLIST } from '../data';
import { lofiSynth } from '../utils/audio';

export default function BgmPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const hasAutoStarted = useRef(false);

  const currentTrack = BGM_PLAYLIST[currentTrackIndex];

  const handleTogglePlay = () => {
    if (isPlaying) {
      lofiSynth.pause();
      setIsPlaying(false);
    } else {
      lofiSynth.play(currentTrack.url);
      setIsPlaying(true);
    }
  };

  const handleSkip = () => {
    const nextIndex = (currentTrackIndex + 1) % BGM_PLAYLIST.length;
    setCurrentTrackIndex(nextIndex);
    lofiSynth.play(BGM_PLAYLIST[nextIndex].url);
    setIsPlaying(true);
  };

  const handleTrackSelect = (index: number) => {
    setCurrentTrackIndex(index);
    lofiSynth.play(BGM_PLAYLIST[index].url);
    setIsPlaying(true);
    setShowPlaylist(false);
  };

  // Auto-play on load
  useEffect(() => {
    const tryAutoPlay = () => {
      if (hasAutoStarted.current) return;
      lofiSynth.play(currentTrack.url);
      setIsPlaying(true);
      hasAutoStarted.current = true;
    };

    tryAutoPlay();

    if (!lofiSynth.getIsPlaying()) {
      const startOnInteraction = () => {
        tryAutoPlay();
        document.removeEventListener('click', startOnInteraction);
      };
      document.addEventListener('click', startOnInteraction);
      return () => document.removeEventListener('click', startOnInteraction);
    }
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      lofiSynth.pause();
    };
  }, []);

  return (
    <div id="bgm-player" className="relative z-50 flex flex-col md:flex-row items-center gap-3 bg-white/70 backdrop-blur-sm border border-beige-300 rounded-lg p-2.5 px-4 shadow-sm text-xs text-beige-800 w-full max-w-sm md:max-w-md">
      {/* BGM Cover Image */}
      <div className={`relative flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-beige-400 ${isPlaying ? 'animate-spin duration-3000' : ''}`}>
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Track Info Marquee */}
      <div className="flex-1 min-w-0 w-full text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-1.5 font-mono text-[10px] text-beige-400 font-bold tracking-wider">
          <Music size={10} className={isPlaying ? 'animate-pulse text-naver-green' : ''} />
          <span>BGM PLAYER</span>
          {isPlaying && <span className="inline-block w-1.5 h-1.5 rounded-full bg-naver-green animate-ping" />}
        </div>
        <div className="relative overflow-hidden h-4 mt-0.5">
          <p className={`font-serif-korean font-bold whitespace-nowrap text-[11px] text-beige-900 ${isPlaying ? 'animate-marquee' : ''}`}>
            {currentTrack.title} - <span className="text-beige-700 font-normal">{currentTrack.artist}</span>
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          id="btn-bgm-play"
          onClick={handleTogglePlay}
          className="p-1.5 rounded-full bg-beige-200 hover:bg-beige-300 hover:text-beige-900 text-beige-800 transition-colors"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
        </button>
        <button
          id="btn-bgm-skip"
          onClick={handleSkip}
          className="p-1.5 rounded-full bg-beige-200 hover:bg-beige-300 hover:text-beige-900 text-beige-800 transition-colors"
          title="Next Track"
        >
          <SkipForward size={12} fill="currentColor" />
        </button>
        <button
          id="btn-bgm-playlist"
          onClick={() => setShowPlaylist(!showPlaylist)}
          className={`p-1.5 rounded-full transition-colors ${showPlaylist ? 'bg-naver-green text-white hover:bg-naver-green/90' : 'bg-beige-200 hover:bg-beige-300 text-beige-800'}`}
          title="Playlist"
        >
          <ListMusic size={12} />
        </button>
      </div>

      {/* Playlist Dropdown */}
      {showPlaylist && (
        <div className="absolute top-full right-0 mt-1 w-64 bg-white/95 backdrop-blur-md border border-beige-300 rounded-lg shadow-lg z-[9999] p-2 text-[11px] animate-fadeIn">
          <div className="px-2 py-1.5 border-b border-beige-200 text-[10px] uppercase font-mono tracking-wider font-bold text-beige-400 flex justify-between items-center">
            <span>BGM Playlist</span>
            <span className="text-naver-green font-normal">{BGM_PLAYLIST.length} tracks</span>
          </div>
          <div className="mt-1 space-y-0.5 max-h-40 overflow-y-auto">
            {BGM_PLAYLIST.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => handleTrackSelect(idx)}
                className={`w-full text-left p-1.5 px-2 rounded flex items-center gap-2 transition-colors ${idx === currentTrackIndex ? 'bg-beige-200/60 font-bold text-beige-900' : 'hover:bg-beige-100 text-beige-700'}`}
              >
                <img
                  src={track.cover}
                  alt={track.title}
                  className="w-5 h-5 rounded-full object-cover flex-shrink-0 border border-beige-300"
                />
                <div className="flex-1 min-w-0 flex items-center justify-between">
                  <span className="truncate">{track.title}</span>
                  <span className="font-mono text-[9px] text-beige-400 shrink-0 ml-1">{track.duration}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
