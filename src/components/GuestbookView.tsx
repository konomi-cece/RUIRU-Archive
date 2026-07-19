/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GuestbookMessage } from '../types';
import { INITIAL_GUESTBOOK_MESSAGES } from '../data';
import { MessageSquareCode, Smile, Lock, Send, User, Trash2, Heart, Sparkles } from 'lucide-react';

export default function GuestbookView() {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [nickname, setNickname] = useState('');
  const [content, setContent] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('avatar-bunny');
  const [isPrivate, setIsPrivate] = useState(false);
  const [likes, setLikes] = useState<Record<string, number>>({});

  // Loaded merged guestbook messages
  useEffect(() => {
    const saved = localStorage.getItem('ruiru_guestbook');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages(INITIAL_GUESTBOOK_MESSAGES);
      localStorage.setItem('ruiru_guestbook', JSON.stringify(INITIAL_GUESTBOOK_MESSAGES));
    }

    // load message likes count
    const savedLikes = localStorage.getItem('ruiru_msg_likes');
    if (savedLikes) {
      setLikes(JSON.parse(savedLikes));
    }
  }, []);

  // Avatar Options Catalog
  const avatars = [
    { id: 'avatar-bunny', emoji: '🐰', label: 'Bunny' },
    { id: 'avatar-cat', emoji: '🐱', label: 'Kitty' },
    { id: 'avatar-camera', emoji: '📸', label: 'Camera' },
    { id: 'avatar-coffee', emoji: '☕', label: 'Coffee' },
    { id: 'avatar-book', emoji: '📖', label: 'Book' },
    { id: 'avatar-record', emoji: '🎧', label: 'Music' },
  ];

  const handlePostMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim() || !content.trim()) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newMessage: GuestbookMessage = {
      id: `guest-custom-${Date.now()}`,
      nickname: nickname.trim(),
      content: content.trim(),
      avatarId: selectedAvatar,
      date: formattedDate,
      isPrivate
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('ruiru_guestbook', JSON.stringify(updated));

    // Reset Form
    setNickname('');
    setContent('');
    setIsPrivate(false);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter((msg) => msg.id !== id);
    setMessages(updated);
    localStorage.setItem('ruiru_guestbook', JSON.stringify(updated));
  };

  const handleLikeMessage = (id: string) => {
    const currentCount = likes[id] || 0;
    const updatedLikes = { ...likes, [id]: currentCount + 1 };
    setLikes(updatedLikes);
    localStorage.setItem('ruiru_msg_likes', JSON.stringify(updatedLikes));
  };

  return (
    <div className="space-y-6">
      {/* Tab Title Section */}
      <div className="border-b border-beige-300 pb-3">
        <h2 className="font-serif font-bold text-xl text-beige-900 tracking-wide">Guestbook</h2>
        <p className="text-[11px] font-mono text-beige-400 uppercase mt-0.5 tracking-wider">Leave a gentle greeting or whisper a warm message</p>
      </div>

      {/* Guestbook Entry Form */}
      <form
        id="guestbook-form"
        onSubmit={handlePostMessage}
        className="bg-white border border-beige-300 rounded-xl p-5 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-1.5 text-naver-green text-xs font-mono font-bold pb-2 border-b border-dashed border-beige-200">
          <MessageSquareCode size={13} />
          <span>LEAVE A MEMORY IN RUIRU'S ROOM</span>
        </div>

        {/* Inputs Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nickname */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Visitor Nickname</label>
            <input
              type="text"
              placeholder="Your name or handle..."
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full text-xs bg-beige-50 border border-beige-300 rounded-lg p-2.5 text-beige-900 placeholder:text-beige-400 focus:outline-none focus:ring-1 focus:ring-beige-400"
              maxLength={20}
              required
            />
          </div>

          {/* Secret Toggle */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Whisper Mode</label>
            <button
              type="button"
              onClick={() => setIsPrivate(!isPrivate)}
              className={`w-full flex items-center justify-between p-2 px-3 border rounded-lg text-xs transition-colors ${isPrivate ? 'bg-[#FCF7ED] border-[#E6C280] text-[#8C6D1F]' : 'bg-beige-50 border-beige-300 text-beige-600 hover:bg-beige-100'}`}
            >
              <div className="flex items-center gap-1.5 font-medium">
                <Lock size={12} className={isPrivate ? 'text-[#C59B27]' : 'text-beige-400'} />
                <span>{isPrivate ? 'Secret Whisper' : 'Public Post'}</span>
              </div>
              <span className="text-[10px] font-mono text-beige-400">{isPrivate ? 'Lock' : 'Open'}</span>
            </button>
          </div>
        </div>

        {/* Avatar Selectors */}
        <div className="space-y-1.5">
          <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Select Stamp Avatar</label>
          <div className="flex flex-wrap gap-2">
            {avatars.map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setSelectedAvatar(av.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs transition-all ${selectedAvatar === av.id ? 'bg-beige-100 border-beige-800 text-beige-950 font-semibold scale-102 shadow-2xs' : 'bg-white hover:bg-beige-50 border-beige-200 text-beige-500'}`}
              >
                <span className="text-sm select-none">{av.emoji}</span>
                <span className="font-mono text-[10px]">{av.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-1">
          <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Greeting Message</label>
          <textarea
            placeholder="Write a sweet message... (e.g. Hope your day shines beautifully! Your content analyses are incredibly cozy.)"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-24 text-xs bg-beige-50 border border-beige-300 rounded-lg p-2.5 text-beige-900 placeholder:text-beige-400 focus:outline-none focus:ring-1 focus:ring-beige-400 resize-none font-serif-korean"
            required
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="px-5 py-2 bg-naver-green hover:bg-naver-green/90 text-white text-xs font-semibold rounded-full flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Send size={12} />
            <span>Leave Memory</span>
          </button>
        </div>
      </form>

      {/* Guestbook list ledger */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white border border-beige-300 rounded-xl p-8 text-center text-beige-400">
            <Smile size={32} className="mx-auto text-beige-300 mb-2" />
            <p className="text-sm font-serif">Be the first to leave a greeting in the ledger!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const avatarMatch = avatars.find((av) => av.id === msg.avatarId);
            const stampEmoji = avatarMatch?.emoji || '🌸';
            
            return (
              <div
                key={msg.id}
                className={`bg-white border border-beige-300 rounded-xl p-4.5 shadow-2xs flex gap-3.5 relative overflow-hidden transition-all hover:border-beige-400 ${msg.isPrivate ? 'bg-[#FCFAF2]/60' : ''}`}
              >
                {/* Stamp Icon */}
                <div className="w-10 h-10 rounded-full bg-beige-50 border border-beige-200/60 flex items-center justify-center text-xl shrink-0 select-none shadow-3xs">
                  {stampEmoji}
                </div>

                {/* Message Context */}
                <div className="flex-1 space-y-1.5 min-w-0">
                  {/* Username & Date Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-bold text-beige-900 font-serif-korean">{msg.nickname}</span>
                      <span className="font-mono text-[9px] text-beige-400">{msg.date}</span>
                      {msg.isPrivate && (
                        <span className="flex items-center gap-0.5 text-[9px] font-mono text-[#B3933C] bg-[#FAF3D9] px-1.5 py-0.2 rounded-full font-bold">
                          <Lock size={8} /> Secret
                        </span>
                      )}
                    </div>

                    {/* Trash Button for Custom Entries */}
                    {msg.id.startsWith('guest-custom-') && (
                      <button
                        id={`btn-delete-msg-${msg.id}`}
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-1 rounded text-beige-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Delete message"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>

                  {/* Comment Body */}
                  <p className="text-xs text-beige-800 font-serif-korean leading-relaxed text-justify break-words">
                    {msg.isPrivate ? (
                      <span className="italic text-beige-500 flex items-center gap-1">
                        <Lock size={11} className="text-beige-300" />
                        Whispered: "This message is visible to Ruiru and you."
                      </span>
                    ) : (
                      msg.content
                    )}
                  </p>

                  {/* Quick Stamp interactions */}
                  {!msg.isPrivate && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleLikeMessage(msg.id)}
                        className="flex items-center gap-1 text-[10px] font-mono font-bold text-beige-400 hover:text-red-500 transition-colors"
                      >
                        <Heart size={10} className="text-red-400" />
                        <span>({likes[msg.id] || 0})</span>
                      </button>
                      <span className="text-[9px] text-beige-200 font-mono">•</span>
                      <span className="text-[10px] font-mono text-beige-400 flex items-center gap-0.5">
                        <Sparkles size={10} className="text-naver-green" /> Stamp Received
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
