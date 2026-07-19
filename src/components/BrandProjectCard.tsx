/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BlogPost } from '../types';
import { Quote, ArrowUpRight } from 'lucide-react';

interface BrandProjectCardProps {
  post: BlogPost;
  onSelect: (post: BlogPost) => void;
}

export default function BrandProjectCard({ post, onSelect }: BrandProjectCardProps) {
  return (
    <div className="group bg-white border border-beige-300 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Poster Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-beige-100">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
        {/* Category badge */}
        <span className="absolute top-3 left-3 text-[9px] font-mono font-bold text-white bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full uppercase tracking-wider">
          {post.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Date */}
        <span className="text-[10px] font-mono text-beige-400 tracking-wider uppercase mb-2">
          {post.date}
        </span>

        {/* Title */}
        <h3 className="font-serif font-bold text-base md:text-lg text-beige-950 leading-snug group-hover:text-naver-green transition-colors mb-3">
          {post.title}
        </h3>

        {/* Promotional Copy — blockquote style */}
        <div className="flex-1 relative pl-4 border-l-2 border-beige-200 group-hover:border-naver-green/30 transition-colors">
          <Quote size={14} className="absolute -left-[5px] -top-1 text-beige-300 rotate-180" />
          <p className="text-xs text-beige-600 font-serif-korean leading-relaxed italic line-clamp-4">
            {post.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-dashed border-beige-100">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono bg-beige-50 text-beige-500 px-2 py-0.5 rounded-full border border-beige-200/60"
            >
              {tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="text-[9px] font-mono text-beige-400">
              +{post.tags.length - 3}
            </span>
          )}
        </div>

        {/* Read More button */}
        <button
          onClick={() => onSelect(post)}
          className="mt-4 w-full py-2 bg-beige-100 hover:bg-beige-200 hover:text-beige-950 text-beige-700 text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-all group/btn"
        >
          <span>Read Copy</span>
          <ArrowUpRight size={13} className="opacity-60 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
