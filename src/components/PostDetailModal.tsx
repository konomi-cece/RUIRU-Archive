/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BlogPost } from '../types';
import { X, Clock, User, Heart, Share2, CornerDownRight } from 'lucide-react';

interface PostDetailModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export default function PostDetailModal({ post, onClose }: PostDetailModalProps) {
  // Lock background scroll when modal is open
  useEffect(() => {
    if (post) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [post]);

  if (!post) return null;

  return (
    <div className="fixed inset-0 bg-beige-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Modal Backing */}
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />

      {/* Notebook-styled reading layout */}
      <div 
        id="post-detail-modal"
        className="relative bg-white border border-beige-300 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slideUp text-beige-900"
      >
        {/* Modal Header Actions */}
        <div className="flex items-center justify-between border-b border-beige-200 bg-beige-50/50 p-4 px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-beige-400">
            <span className="text-naver-green font-bold">Ruiru's Archive</span>
            <span>/</span>
            <span className="uppercase tracking-wider">{post.category}</span>
          </div>
          <button
            id="btn-close-modal"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-beige-200 text-beige-500 hover:text-beige-900 transition-colors"
            title="Close Reading"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Scrollable Content Container */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Cover Header Image */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-beige-100 border border-beige-200">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Post Title & Metadata */}
          <div className="space-y-3.5 border-b border-dashed border-beige-200 pb-5">
            <h1 className="font-serif-korean font-bold text-xl md:text-2xl lg:text-3xl text-beige-950 leading-snug tracking-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-beige-500">
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-beige-300" />
                {post.date}
              </span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center gap-1">
                <User size={12} className="text-beige-300" />
                Written by Ruiru
              </span>
              <span className="hidden md:inline">•</span>
              <span className="text-naver-green bg-naver-light px-2 py-0.5 rounded text-[10px]">
                Korean Indie Essay
              </span>
            </div>
          </div>

          {/* Rich Text Paragraphs */}
          <div className="font-serif-korean text-beige-800 text-sm md:text-base leading-relaxed space-y-5 md:space-y-6 max-w-none">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="indent-4 md:indent-6 text-justify tracking-wide">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Video Link (optional) */}
          {post.videoLink && (
            <a
              href={post.videoLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-naver-light border border-naver-green/20 rounded-lg text-naver-green hover:bg-naver-green/10 transition-colors group/link"
            >
              <span className="w-8 h-8 rounded-full bg-naver-green/10 flex items-center justify-center flex-shrink-0 group-hover/link:bg-naver-green/20 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-naver-green"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </span>
              <span className="text-xs font-medium font-sans">{post.videoLink.text}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover/link:translate-x-0.5 transition-transform"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          )}

          {/* Tags footer */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-beige-200">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="text-[10px] text-beige-500 font-mono bg-beige-50 border border-beige-200/50 px-2.5 py-1 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Curation */}
        <div className="border-t border-beige-200 bg-beige-50 p-4 px-6 flex items-center justify-between text-xs text-beige-500 font-mono">
          <div className="flex items-center gap-1 text-beige-400">
            <CornerDownRight size={12} />
            <span>End of Archive Piece</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              className="flex items-center gap-1 hover:text-beige-900 transition-colors"
              onClick={() => alert("Copied entry link to clipboard!")}
            >
              <Share2 size={12} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
