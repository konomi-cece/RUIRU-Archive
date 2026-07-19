/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Heart, Share2, Compass, Github, Instagram } from 'lucide-react';
import avatarImg from '../../assets/image/avater.jpg';

interface ProfileCardProps {
  onNavigate: (tab: 'home' | 'archive' | 'diary' | 'guestbook' | 'about') => void;
  activeTab: string;
}

export default function ProfileCard({ onNavigate, activeTab }: ProfileCardProps) {
  const [todayVisitors, setTodayVisitors] = useState(0);
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [likeCount, setLikeCount] = useState(() => {
    const saved = localStorage.getItem('ruiru_blog_likes');
    return saved ? parseInt(saved, 10) : 384;
  });
  const [isLiked, setIsLiked] = useState(() => {
    return localStorage.getItem('ruiru_blog_is_liked') === 'true';
  });

  useEffect(() => {
    // Visitor counters with local persistence
    const lastVisitDate = localStorage.getItem('ruiru_last_visit_date');
    const todayStr = new Date().toDateString();

    let today = 42;
    let total = 12805;

    const savedToday = localStorage.getItem('ruiru_today_visitors');
    const savedTotal = localStorage.getItem('ruiru_total_visitors');

    if (savedToday) today = parseInt(savedToday, 10);
    if (savedTotal) total = parseInt(savedTotal, 10);

    if (lastVisitDate !== todayStr) {
      // New day visit!
      today = 1; // start from 1 or increment existing? Let's just reset today to 1 and increment total
      total += 1;
      localStorage.setItem('ruiru_last_visit_date', todayStr);
    } else {
      // Same day, let's just increment by 1 for this session if it hasn't incremented yet, or do a gentle refresh increase
      const hasCountedSession = sessionStorage.getItem('ruiru_session_counted');
      if (!hasCountedSession) {
        today += 1;
        total += 1;
        sessionStorage.setItem('ruiru_session_counted', 'true');
      }
    }

    setTodayVisitors(today);
    setTotalVisitors(total);

    localStorage.setItem('ruiru_today_visitors', today.toString());
    localStorage.setItem('ruiru_total_visitors', total.toString());
  }, []);

  const handleLike = () => {
    if (isLiked) {
      const newLikes = likeCount - 1;
      setLikeCount(newLikes);
      setIsLiked(false);
      localStorage.setItem('ruiru_blog_likes', newLikes.toString());
      localStorage.removeItem('ruiru_blog_is_liked');
    } else {
      const newLikes = likeCount + 1;
      setLikeCount(newLikes);
      setIsLiked(true);
      localStorage.setItem('ruiru_blog_likes', newLikes.toString());
      localStorage.setItem('ruiru_blog_is_liked', 'true');
    }
  };

  return (
    <div id="profile-card" className="flex flex-col gap-6 bg-white border border-beige-300 rounded-xl p-5 shadow-sm text-sm text-beige-800 w-full">
      {/* Visitor Counter Widget */}
      <div className="border-b border-dashed border-beige-200 pb-4 text-center font-mono">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-beige-50 rounded-md p-1.5 border border-beige-200/50">
            <span className="text-beige-400 font-bold block text-[10px] uppercase tracking-wider">TODAY</span>
            <span className="text-naver-green font-bold text-sm tracking-tight">
              {todayVisitors.toString().padStart(3, '0')}
            </span>
          </div>
          <div className="bg-beige-50 rounded-md p-1.5 border border-beige-200/50">
            <span className="text-beige-400 font-bold block text-[10px] uppercase tracking-wider">TOTAL</span>
            <span className="text-beige-800 font-bold text-sm tracking-tight">
              {totalVisitors.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Polaroid Portrait Picture Frame */}
      <div className="flex flex-col items-center">
        <div className="relative bg-[#FAFAF8] border border-beige-300 p-3.5 pb-6 rounded-sm shadow-md rotate-1 hover:rotate-0 transition-all duration-300 transform max-w-[190px]">
          {/* Decorative washi tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-beige-300/40 backdrop-blur-[1px] border border-beige-400/10 rotate-1" />
          
          {/* Avatar Area */}
          <div className="w-40 h-40 bg-beige-200 overflow-hidden relative border border-beige-300/50 rounded-xs flex items-center justify-center">
            <img
              src={avatarImg}
              alt="Ruiru's Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Handwriting-style Tag */}
          <p className="mt-4 text-center font-serif font-bold text-xs text-beige-700 italic">
            "Archive of Days"
          </p>
        </div>
      </div>

      {/* Personal Info Profile */}
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="font-serif font-bold text-lg text-beige-900 tracking-wide flex items-center justify-center gap-1.5">
            Ruiru
            <span className="inline-block w-2 h-2 rounded-full bg-naver-green animate-pulse" title="Online Room Active" />
          </h2>
          <p className="text-[11px] font-mono text-beige-400 mt-0.5 uppercase tracking-widest font-bold">LITERATURE & CURATION</p>
        </div>

        <p className="text-xs text-beige-700 leading-relaxed font-serif-korean bg-beige-50 border border-beige-200/40 rounded-lg p-3">
          Recording my observations on music, culture, and creative projects.
          A personal archive of content practice, films, music scenes, and stories.
        </p>

        {/* Info Rows */}
        <div className="space-y-2.5 font-mono text-xs border-t border-dashed border-beige-200 pt-3">
          <div className="flex items-center gap-2.5 text-beige-700">
            <MapPin size={13} className="text-beige-400" />
            <span className="text-beige-500">Location:</span>
            <span className="font-sans font-medium text-beige-800">China</span>
          </div>
          <div className="flex items-center gap-2.5 text-beige-700 truncate">
            <Mail size={13} className="text-beige-400 shrink-0" />
            <span className="text-beige-500 shrink-0">Email:</span>
            <a 
              href="mailto:ruiruhere@hotmail.com" 
              className="font-sans font-medium text-beige-800 hover:text-naver-green transition-colors truncate"
              title="Send Email"
            >
              ruiruhere@hotmail.com
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-beige-700">
            <Compass size={13} className="text-beige-400" />
            <span className="text-beige-500">Interests:</span>
            <span className="font-sans text-xs text-beige-800 font-medium">Drama, Film, Book, Music</span>
          </div>
        </div>

        {/* Social Icons & Interaction */}
        <div className="flex items-center justify-between border-t border-dashed border-beige-200 pt-4">
          <div className="flex items-center gap-2">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-full hover:bg-beige-100 text-beige-500 hover:text-beige-900 transition-colors"
            >
              <Github size={15} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-full hover:bg-beige-100 text-beige-500 hover:text-beige-900 transition-colors"
            >
              <Instagram size={15} />
            </a>
          </div>

          {/* Naver-style Sympathy Heart button */}
          <button
            id="btn-profile-like"
            onClick={handleLike}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all text-xs ${isLiked ? 'bg-red-50 border-red-200 text-red-500' : 'bg-beige-50 border-beige-300 text-beige-600 hover:bg-beige-100'}`}
          >
            <Heart size={12} className={isLiked ? 'fill-red-500 animate-bounce' : ''} />
            <span className="font-mono text-[11px] font-bold">{likeCount}</span>
          </button>
        </div>
      </div>

      {/* Naver Blog Category Tree Widget */}
      <div className="border-t border-dashed border-beige-200 pt-4">
        <p className="font-mono text-[10px] uppercase text-beige-400 tracking-widest font-bold mb-2 flex items-center gap-1.5">
          <span>📁 ROOM CATEGORIES</span>
        </p>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => onNavigate('home')}
            className={`w-full text-left p-1.5 px-2 rounded-md flex items-center justify-between transition-colors ${activeTab === 'home' ? 'bg-beige-100 text-beige-900 font-bold' : 'hover:bg-beige-50 text-beige-600'}`}
          >
            <span>🏠 Home Log</span>
            <span className="text-[10px] font-mono text-beige-400">log</span>
          </button>
          <button
            onClick={() => onNavigate('archive')}
            className={`w-full text-left p-1.5 px-2 rounded-md flex items-center justify-between transition-colors ${activeTab === 'archive' ? 'bg-beige-100 text-beige-900 font-bold' : 'hover:bg-beige-50 text-beige-600'}`}
          >
            <span>📂 Ruiru's Archive</span>
            <span className="text-[10px] font-mono text-naver-green font-bold">★</span>
          </button>
          <div className="pl-4 space-y-0.5 border-l border-beige-200 ml-2.5">
            <button 
              onClick={() => onNavigate('archive')}
              className="w-full text-left p-1 text-beige-500 hover:text-beige-800 transition-colors flex items-center gap-1 text-[11px]"
            >
              <span>• Film & Video</span>
            </button>
            <button 
              onClick={() => onNavigate('archive')}
              className="w-full text-left p-1 text-beige-500 hover:text-beige-800 transition-colors flex items-center gap-1 text-[11px]"
            >
              <span>• Music & Culture</span>
            </button>
            <button 
              onClick={() => onNavigate('archive')}
              className="w-full text-left p-1 text-beige-500 hover:text-beige-800 transition-colors flex items-center gap-1 text-[11px]"
            >
              <span>• Brand Projects</span>
            </button>
            <button 
              onClick={() => onNavigate('archive')}
              className="w-full text-left p-1 text-beige-500 hover:text-beige-800 transition-colors flex items-center gap-1 text-[11px]"
            >
              <span>• Writing</span>
            </button>
          </div>
          <button
            onClick={() => onNavigate('diary')}
            className={`w-full text-left p-1.5 px-2 rounded-md flex items-center justify-between transition-colors ${activeTab === 'diary' ? 'bg-beige-100 text-beige-900 font-bold' : 'hover:bg-beige-50 text-beige-600'}`}
          >
            <span>📝 Daily Diary</span>
            <span className="text-[10px] font-mono text-beige-400">daily</span>
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`w-full text-left p-1.5 px-2 rounded-md flex items-center justify-between transition-colors ${activeTab === 'about' ? 'bg-beige-100 text-beige-900 font-bold' : 'hover:bg-beige-50 text-beige-600'}`}
          >
            <span>🌿 About Ruiru</span>
            <span className="text-[10px] font-mono text-beige-400">profile</span>
          </button>
          <button
            onClick={() => onNavigate('guestbook')}
            className={`w-full text-left p-1.5 px-2 rounded-md flex items-center justify-between transition-colors ${activeTab === 'guestbook' ? 'bg-beige-100 text-beige-900 font-bold' : 'hover:bg-beige-50 text-beige-600'}`}
          >
            <span>💬 Guestbook</span>
            <span className="text-[10px] font-mono text-naver-green bg-naver-light px-1.5 rounded-full font-bold">N</span>
          </button>
        </div>
      </div>
    </div>
  );
}
