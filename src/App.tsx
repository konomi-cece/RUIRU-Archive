/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ActiveTab, BlogPost } from './types';
import { INITIAL_BLOG_POSTS } from './data';

// Component Imports
import BgmPlayer from './components/BgmPlayer';
import ProfileCard from './components/ProfileCard';
import BlogPostCard from './components/BlogPostCard';
import BrandProjectCard from './components/BrandProjectCard';
import PostDetailModal from './components/PostDetailModal';
import DiaryView from './components/DiaryView';
import GuestbookView from './components/GuestbookView';
import AboutView from './components/AboutView';

// Icon Imports
import { 
  Home, BookOpen, CalendarDays, User, MessageCircle, 
  Search, ArrowRight, Sparkles, BookOpenCheck, Quote, Flame, MapPin, Mail, Compass
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [archiveCategory, setArchiveCategory] = useState<string>('All');

  // Mini Room interactive items
  const [miniRoomItemMsg, setMiniRoomItemMsg] = useState('Welcome! Click around Ruiru\'s mini desk.');
  const [roomLikes, setRoomLikes] = useState(() => {
    const saved = localStorage.getItem('ruiru_room_likes');
    return saved ? parseInt(saved, 10) : 185;
  });

  const handleItemClick = (itemName: string, customText: string) => {
    setMiniRoomItemMsg(`[Desk Observation] ${customText}`);
  };

  // Filter posts
  const filteredPosts = INITIAL_BLOG_POSTS.filter(post => {
    const matchesCategory = archiveCategory === 'All' || post.category === archiveCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Featured posts for Home showcase (first 2)
  const featuredPosts = INITIAL_BLOG_POSTS.slice(0, 2);

  return (
    <div className="min-h-screen bg-beige-100 flex flex-col justify-between selection:bg-naver-light selection:text-naver-green font-sans antialiased text-beige-800 pb-12 transition-colors duration-300">
      
      {/* Top Banner / Announcement Bar */}
      <div className="bg-beige-900 text-beige-200 py-2 px-4 text-center text-[11px] font-mono tracking-widest font-bold flex items-center justify-center gap-1 border-b border-beige-800">
        <Sparkles size={11} className="text-naver-green animate-pulse" />
        <span>A Room of One's Own • RUIRU'S ARCHIVE IS LIVE</span>
      </div>

      {/* Main Core Shell wrapper */}
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 lg:px-8 mt-6 flex-1 flex flex-col gap-6">
        
        {/* Navigation & Header Column */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-beige-300 rounded-2xl p-4 md:p-6 shadow-sm">
          {/* Logo Name */}
          <div className="text-center md:text-left space-y-1">
            <h1 
              onClick={() => setActiveTab('home')}
              className="font-serif font-bold text-2xl md:text-3xl tracking-wide text-beige-950 cursor-pointer hover:text-naver-green transition-colors flex items-center justify-center md:justify-start gap-2"
            >
              Ruiru's Archive
            </h1>
            <p className="text-xs font-serif italic text-beige-500">
              "Observing films, music scenes, and local creative slow projects."
            </p>
          </div>

          {/* Integration of Nostalgic BGM Player */}
          <BgmPlayer />
        </header>

        {/* Home tabs menu selectors (top navbar in mobile, also highlights sidebar active state) */}
        <div className="md:hidden flex items-center justify-around bg-white border border-beige-300 rounded-full p-1.5 shadow-sm text-xs text-beige-600 font-medium">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${activeTab === 'home' ? 'bg-beige-900 text-beige-50 font-bold shadow-xs' : ''}`}
          >
            <Home size={13} />
            <span>Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('archive')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${activeTab === 'archive' ? 'bg-beige-900 text-beige-50 font-bold shadow-xs' : ''}`}
          >
            <BookOpen size={13} />
            <span>Archive</span>
          </button>
          <button 
            onClick={() => setActiveTab('diary')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${activeTab === 'diary' ? 'bg-beige-900 text-beige-50 font-bold shadow-xs' : ''}`}
          >
            <CalendarDays size={13} />
            <span>Diary</span>
          </button>
          <button 
            onClick={() => setActiveTab('guestbook')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${activeTab === 'guestbook' ? 'bg-beige-900 text-beige-50 font-bold shadow-xs' : ''}`}
          >
            <MessageCircle size={13} />
            <span>Guestbook</span>
          </button>
        </div>

        {/* Two-Column Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Left Column Sidebar (Profile, Stats, Sub-Directories) */}
          <aside className="md:col-span-4 lg:col-span-3 space-y-6">
            <ProfileCard onNavigate={setActiveTab} activeTab={activeTab} />
          </aside>

          {/* Right Column Canvas Content Panel */}
          <main className="md:col-span-8 lg:col-span-9 bg-white border border-beige-300 rounded-2xl p-5 md:p-8 shadow-sm min-h-[70vh] flex flex-col justify-between">
            
            {/* Conditional Tab Rendering */}
            <div>
              {/* HOME VIEW */}
              {activeTab === 'home' && (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Cyworld Inspired Mini-Room Illustration Widget */}
                  <div className="border border-beige-300 bg-beige-50 rounded-xl overflow-hidden p-4 md:p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-beige-200/60 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-2.5 w-2.5 rounded-full bg-naver-green" />
                        <span className="font-mono text-[10px] tracking-wider uppercase font-bold text-beige-500">Ruiru's Cozy Desk Room</span>
                      </div>
                      <button 
                        onClick={() => {
                          const val = roomLikes + 1;
                          setRoomLikes(val);
                          localStorage.setItem('ruiru_room_likes', val.toString());
                        }}
                        className="text-[10px] font-mono text-beige-400 hover:text-red-500 transition-colors flex items-center gap-1"
                        title="Cheer for Ruiru's room"
                      >
                        ❤️ Cheers: <span>{roomLikes}</span>
                      </button>
                    </div>

                    {/* Cyber desk display */}
                    <div className="relative bg-white border border-beige-200 rounded-lg aspect-3/1 md:aspect-[3.5/1] overflow-hidden flex items-center justify-center p-3">
                      {/* Grid background representing floorboards or tatami */}
                      <div className="absolute inset-0 bg-[radial-gradient(#e5ddd2_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-40" />

                      {/* Room elements - interactive on-click */}
                      <div className="relative flex items-center justify-around w-full max-w-md z-10 select-none">
                        
                        {/* Book shelf */}
                        <div 
                          onClick={() => handleItemClick('books', '我们为什么要读书？在播客硬核读书会FM的简介上，写着这样一句话——「广义上的读书，是富有反思的自我对话」。如果说，我们的世界向来充斥着与他人的交流，人们时而在言语对话中获得些许同理心，浅尝被倾听的体验和被理解的快乐，那么，读书就是一场和自我的对话。')}
                          className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
                          title="Literature Shelf"
                        >
                          <span className="text-3xl md:text-4xl drop-shadow-xs">📚</span>
                          <span className="text-[9px] font-mono text-beige-400 mt-1">Literature Shelf</span>
                        </div>

                        {/* Record player */}
                        <div 
                          onClick={() => handleItemClick('turntable', "An analog turntable playing warm city-pop, bedroom folk, and Shibuya-kei records.")}
                          className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
                          title="Record Player"
                        >
                          <span className="text-3xl md:text-4xl drop-shadow-xs">🎵</span>
                          <span className="text-[9px] font-mono text-beige-400 mt-1">Vinyl Station</span>
                        </div>

                        {/* Matcha bowl / Tea */}
                        <div 
                          onClick={() => handleItemClick('tea', "A cup of warm Kyoto hojicha tea, filling the workspace with a toasted timber aroma.")}
                          className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
                          title="Tea Cup"
                        >
                          <span className="text-3xl md:text-4xl drop-shadow-xs">🍵</span>
                          <span className="text-[9px] font-mono text-beige-400 mt-1">Toasted Hojicha</span>
                        </div>

                        {/* Potted plants */}
                        <div 
                          onClick={() => handleItemClick('plants', "A fresh monstera leaf and potted ferns, bringing East Asian natural elements indoors.")}
                          className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
                          title="Monstera plant"
                        >
                          <span className="text-3xl md:text-4xl drop-shadow-xs">🪴</span>
                          <span className="text-[9px] font-mono text-beige-400 mt-1">House Plants</span>
                        </div>

                        {/* Writer's laptop */}
                        <div 
                          onClick={() => handleItemClick('laptop', "Writing essays on cinematic framing, brand strategy narrative, and local culture reviews.")}
                          className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
                          title="Writer's Desk"
                        >
                          <span className="text-3xl md:text-4xl drop-shadow-xs">💻</span>
                          <span className="text-[9px] font-mono text-beige-400 mt-1">Typing Box</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive room status bubble */}
                    <div className="bg-beige-100 rounded-lg p-2.5 px-3.5 border border-beige-200 text-[11px] font-serif-korean text-beige-700 italic flex items-center gap-2">
                      <Quote size={12} className="text-naver-green shrink-0" />
                      <span>{miniRoomItemMsg}</span>
                    </div>
                  </div>

                  {/* Personal background card */}
                  <div className="bg-beige-50 border border-beige-300 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-mono text-[10px] uppercase text-beige-400 tracking-wider font-bold">LITERARY ROOTS</h4>
                      <p className="font-serif-korean text-xs text-beige-700 font-bold mt-1.5">Chinese Language & Literature major</p>
                      <p className="text-[11px] text-beige-500 mt-1 leading-normal">
                        Applying narrative theory, poetic cadence, and research to digital brand storytelling.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('about')}
                      className="text-[11px] font-mono text-naver-green font-bold text-left hover:underline mt-3 flex items-center gap-1"
                    >
                      Read Profile <ArrowRight size={11} />
                    </button>
                  </div>

                  {/* Highlight Showcase - Featured Posts */}
                  <div className="space-y-3.5 pt-2">
                    <h3 className="font-serif font-bold text-base text-beige-900 border-b border-beige-200 pb-2 flex items-center gap-2">
                      <BookOpenCheck size={16} className="text-naver-green" />
                      <span>Featured Archive Pieces</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {featuredPosts.map((post) => (
                        <div
                          key={post.id}
                          className="border border-beige-300 rounded-xl overflow-hidden bg-white hover:shadow-xs transition-shadow flex flex-col"
                        >
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-40 object-cover border-b border-beige-200"
                          />
                          <div className="flex flex-col justify-between flex-1 p-4 space-y-3">
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-mono font-bold text-naver-green bg-naver-light px-2 py-0.5 rounded-full uppercase tracking-wider">
                                {post.category}
                              </span>
                              <h4 className="font-serif-korean font-bold text-sm text-beige-950 leading-snug line-clamp-2">
                                {post.title}
                              </h4>
                              <p className="text-[11px] text-beige-600 line-clamp-2 leading-relaxed">
                                {post.description}
                              </p>
                            </div>
                            <button
                              onClick={() => setSelectedPost(post)}
                              className="w-full px-4 py-2 bg-beige-900 hover:bg-beige-800 text-beige-100 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>Open Document</span>
                              <ArrowRight size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Small link index for extra navigation */}
                  <div className="border-t border-dashed border-beige-200 pt-5 flex flex-wrap items-center justify-between text-xs font-mono text-beige-400">
                    <span>© Ruiru's Archive Space • Beijing-China</span>
                    <button 
                      onClick={() => setActiveTab('archive')}
                      className="text-beige-500 hover:text-beige-800 transition-colors flex items-center gap-1"
                    >
                      Browse full index <ArrowRight size={11} />
                    </button>
                  </div>
                </div>
              )}

              {/* ARCHIVE VIEW */}
              {activeTab === 'archive' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Category Filter & Search row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-beige-200 pb-4">
                    <div className="space-y-1">
                      <h2 className="font-serif font-bold text-xl text-beige-900 tracking-wide">Ruiru's Archive</h2>
                      <p className="text-[11px] font-mono text-beige-400 uppercase tracking-wider">A collection of papers, curatorial strategies, and notes</p>
                    </div>

                    {/* Simple search bar */}
                    <div className="relative w-full md:w-64 flex-shrink-0">
                      <input
                        type="text"
                        placeholder="Search records, tags..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full text-xs bg-beige-50 border border-beige-300 rounded-full py-2 pl-9 pr-4 text-beige-900 placeholder:text-beige-400 focus:outline-none focus:ring-1 focus:ring-beige-400"
                      />
                      <Search className="absolute left-3 top-2.5 text-beige-400" size={13} />
                    </div>
                  </div>

                  {/* Horizontal Category selector */}
                  <div className="flex flex-wrap gap-1.5 border-b border-beige-100 pb-3">
                    {['All', 'Film & Video', 'Music & Culture', 'Brand Projects', 'Writing'].map((category) => {
                      const isSelected = archiveCategory === category;
                      return (
                        <button
                          key={category}
                          onClick={() => setArchiveCategory(category)}
                          className={`text-xs px-3.5 py-1.5 rounded-full border transition-all ${isSelected ? 'bg-beige-900 border-beige-900 text-beige-50 font-semibold' : 'bg-white border-beige-200 hover:bg-beige-50 text-beige-600'}`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  {/* Grid layout for Posts */}
                  {filteredPosts.length === 0 ? (
                    <div className="bg-white border border-beige-300 rounded-xl p-12 text-center text-beige-400">
                      <Search size={32} className="mx-auto text-beige-300 mb-2" />
                      <p className="text-sm font-serif">No articles match your search parameters.</p>
                      <button
                        onClick={() => { setSearchQuery(''); setArchiveCategory('All'); }}
                        className="text-xs text-naver-green underline mt-2"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : archiveCategory === 'Brand Projects' ? (
                    /* Brand Projects — Card Gallery with poster + copy layout */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredPosts.map((post) => (
                        <BrandProjectCard
                          key={post.id}
                          post={post}
                          onSelect={setSelectedPost}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredPosts.map((post) => (
                        <BlogPostCard
                          key={post.id}
                          post={post}
                          onSelect={setSelectedPost}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* DIARY VIEW */}
              {activeTab === 'diary' && <DiaryView />}

              {/* GUESTBOOK VIEW */}
              {activeTab === 'guestbook' && <GuestbookView />}

              {/* ABOUT VIEW */}
              {activeTab === 'about' && <AboutView />}

            </div>

            {/* Aesthetic Stamp Footer under Main Content */}
            <div className="border-t border-dashed border-beige-200 mt-12 pt-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-beige-400">
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-beige-500">
                <span className="flex items-center gap-1">
                  <MapPin size={11} className="text-beige-300" /> Location: China
                </span>
                <span className="flex items-center gap-1">
                  <Mail size={11} className="text-beige-300" /> ruiruhere@hotmail.com
                </span>
                <span className="flex items-center gap-1">
                  <Compass size={11} className="text-beige-300" /> East Asia Curation
                </span>
              </div>
              <div className="text-center md:text-right text-[10px] uppercase font-bold text-beige-300">
                🌱 Ruiru's Archive • Since 2026
              </div>
            </div>

          </main>

        </div>

      </div>

      {/* Global Reading Detail Modal Overlay */}
      <PostDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />

    </div>
  );
}
