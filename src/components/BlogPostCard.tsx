/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BlogPost } from '../types';
import { ArrowUpRight, BookOpen, Clock, Tag } from 'lucide-react';

interface BlogPostCardProps {
  post: BlogPost;
  onSelect: (post: BlogPost) => void;
  key?: string;
}

export default function BlogPostCard({ post, onSelect }: BlogPostCardProps) {
  // Category badge colors (indie styling, not corporate)
  const categoryStyles: Record<string, string> = {
    'Film & Video': 'bg-[#ECEAF2] text-[#5D5370]',
    'Music & Culture': 'bg-[#F2ECE6] text-[#705641]',
    'Brand Projects': 'bg-[#E6F0EE] text-[#417066]',
    'Writing': 'bg-[#F0ECE6] text-[#696155]',
  };

  return (
    <div
      id={`post-card-${post.id}`}
      className="group bg-white border border-beige-300 rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full"
    >
      {/* Cover Image Container */}
      <div className="relative aspect-video w-full bg-beige-200 overflow-hidden border-b border-beige-200">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Category tag */}
        <span className={`absolute top-3 left-3 text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm ${categoryStyles[post.category] || 'bg-beige-200 text-beige-800'}`}>
          {post.category}
        </span>
      </div>

      {/* Post Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2.5">
          {/* Date & Read indicator */}
          <div className="flex items-center gap-3 text-[11px] text-beige-400 font-mono">
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 font-sans">
              <BookOpen size={11} />
              Literature Essay
            </span>
          </div>

          {/* Title */}
          <h3 className="font-serif-korean font-bold text-base md:text-lg text-beige-900 group-hover:text-naver-green transition-colors leading-snug tracking-tight">
            {post.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-beige-600 line-clamp-3 leading-relaxed">
            {post.description}
          </p>
        </div>

        {/* Footer info: tags & CTA */}
        <div className="mt-5 pt-4 border-t border-dashed border-beige-200/60 space-y-3">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-0.5 text-[10px] text-beige-500 font-mono bg-beige-50 px-2 py-0.5 rounded-md border border-beige-200/30">
                <Tag size={8} className="text-beige-300" />
                {tag}
              </span>
            ))}
          </div>

          {/* Button CTA */}
          <button
            id={`btn-read-more-${post.id}`}
            onClick={() => onSelect(post)}
            className="w-full py-2 bg-beige-100 hover:bg-beige-200 hover:text-beige-950 text-beige-800 text-xs font-medium rounded-lg flex items-center justify-center gap-1 transition-all"
          >
            <span>Read Entry</span>
            <ArrowUpRight size={13} className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
