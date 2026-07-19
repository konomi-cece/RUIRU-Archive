/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, Award, Compass, Heart, Film, Disc, Sparkles } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="space-y-8 animate-fadeIn text-beige-800">
      {/* Title Section */}
      <div className="border-b border-beige-300 pb-3">
        <h2 className="font-serif font-bold text-xl text-beige-900 tracking-wide">About Ruiru</h2>
        <p className="text-[11px] font-mono text-beige-400 uppercase mt-0.5 tracking-wider">A profile of literary research, digital curation, and slow aesthetics</p>
      </div>

      {/* Intro blockquote */}
      <div className="relative p-6 bg-[#FCFAF6] border border-beige-300 rounded-xl overflow-hidden shadow-2xs">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-naver-green" />
        <p className="font-serif-korean text-sm md:text-base leading-relaxed text-beige-950 font-bold">
          所有故事都不过是存在的呐喊罢了
        </p>
        <p className="font-serif-korean text-xs text-beige-600 leading-relaxed mt-2">
          「我的存在如此痛苦」、「我的存在如此悲伤」、「我的存在如此苦闷」、「我的存在如此风趣」……人生不过百年，一百年后，一切都会消失……如果一样东西注定会消失，那它真的存在过吗？为了消除这些顾虑，从现在开始，我要一一写下来。
        </p>
      </div>

      {/* Main Grid: Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic & Creative Background */}
        <div className="bg-white border border-beige-300 rounded-xl p-5 shadow-2xs space-y-4">
          <h3 className="font-serif font-bold text-base text-beige-950 flex items-center gap-2 border-b border-beige-200 pb-2.5">
            <BookOpen size={16} className="text-naver-green" />
            <span>Academic Background</span>
          </h3>
          <div className="space-y-3.5">
            <div>
              <span className="font-bold text-xs font-mono uppercase tracking-widest text-beige-400 block">Major</span>
              <p className="text-sm font-semibold text-beige-900 mt-0.5">Chinese Language and Literature (汉语言文学)</p>
              <p className="text-xs text-beige-500 leading-relaxed mt-1">
                Fascinated by classical linguistics, narratology, and the delicate art of prose translation. My studies trained me to listen to structural nuances and paint atmospheres with words.
              </p>
            </div>
            <div>
              <span className="font-bold text-xs font-mono uppercase tracking-widest text-beige-400 block">Focus Areas</span>
              <p className="text-xs text-beige-700 mt-1 flex flex-wrap gap-1.5">
                <span className="bg-beige-50 border border-beige-200 px-2 py-0.5 rounded">East Asian Comparative Literature</span>
                <span className="bg-beige-50 border border-beige-200 px-2 py-0.5 rounded">Creative Writing & Editing</span>
                <span className="bg-beige-50 border border-beige-200 px-2 py-0.5 rounded">Media Sociology</span>
              </p>
            </div>
          </div>
        </div>

        {/* Content Operation Experience */}
        <div className="bg-white border border-beige-300 rounded-xl p-5 shadow-2xs space-y-4">
          <h3 className="font-serif font-bold text-base text-beige-950 flex items-center gap-2 border-b border-beige-200 pb-2.5">
            <Award size={16} className="text-naver-green" />
            <span>Content Curation Experience</span>
          </h3>
          <div className="space-y-3.5">
            <div className="relative pl-3 border-l-2 border-beige-200 space-y-1">
              <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-naver-green" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-beige-900">Brand Editorial Curation</span>
                <span className="font-mono text-[10px] text-beige-400">2024 - PRESENT</span>
              </div>
              <p className="text-xs text-beige-600">
                Formulating brand narrative structures, producing emotional copy, and designing sensory community activations (like slow coffee pop-ups and indie zine libraries).
              </p>
            </div>
            <div className="relative pl-3 border-l-2 border-beige-200 space-y-1">
              <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-beige-300" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-beige-900">Culture & Film Reviewer</span>
                <span className="font-mono text-[10px] text-beige-400">2022 - PRESENT</span>
              </div>
              <p className="text-xs text-beige-600">
                Writing in-depth cultural analyses, film critiques, and record reviews for independent magazines and lifestyle media outlets.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Passion: East Asian Cultural Landscape */}
      <div className="bg-white border border-beige-300 rounded-xl p-6 shadow-2xs space-y-4">
        <h3 className="font-serif font-bold text-base text-beige-950 flex items-center gap-2 border-b border-beige-200 pb-2.5">
          <Compass size={16} className="text-naver-green" />
          <span>East Asian Cultural Interest & Social Media Obsession</span>
        </h3>
        
        <p className="text-xs text-beige-700 leading-relaxed text-justify">
          My creative practice is deeply anchored in the shared visual and auditory textures of East Asian urban landscapes. From the slanting, amber sunset bouncing off Taipei’s balconies to the rainy neon of Hong Kong, or the vintage vinyl cafes tucked in Tokyo’s narrow alleys, I treat these physical places as narrative canvases.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-[#FCFAF6] border border-beige-200 rounded-lg p-3.5 space-y-1.5">
            <span className="text-sm font-bold text-beige-900 flex items-center gap-1 font-serif">
              <Film size={13} className="text-beige-500" /> Cinema Atmosphere
            </span>
            <p className="text-[11px] text-beige-500 leading-relaxed">
              Edward Yang, Wong Kar-wai, and Shunji Iwai. Fascinated by their visual language: the slow lenses, physical film grain, reflections, and rich colors that convey longing.
            </p>
          </div>
          <div className="bg-[#FCFAF6] border border-beige-200 rounded-lg p-3.5 space-y-1.5">
            <span className="text-sm font-bold text-beige-900 flex items-center gap-1 font-serif">
              <Disc size={13} className="text-beige-500" /> Vintage Soundscapes
            </span>
            <p className="text-[11px] text-beige-500 leading-relaxed">
              Gathering dusty records, Shibuya-kei pop, bedroom indie, and environmental ambient. I believe sound dictates the temperature and memory-retrieval index of any place.
            </p>
          </div>
          <div className="bg-[#FCFAF6] border border-beige-200 rounded-lg p-3.5 space-y-1.5">
            <span className="text-sm font-bold text-beige-900 flex items-center gap-1 font-serif">
              <Sparkles size={13} className="text-beige-500" /> Sensory Design
            </span>
            <p className="text-[11px] text-beige-500 leading-relaxed">
              Curating tactile, analog experiences. Connecting digital audiences back to tactile paper, ink scent, real roasted coffee beans, and acoustic sounds.
            </p>
          </div>
        </div>
      </div>

      {/* Heavily rotated inspirations ledger */}
      <div className="bg-white border border-beige-300 rounded-xl p-5 shadow-2xs space-y-3">
        <h3 className="font-serif font-bold text-sm text-beige-950 uppercase tracking-wider flex items-center gap-1.5 font-mono text-xs">
          <Heart size={13} className="text-red-400 fill-red-400" /> Current Inspirations (Heavy Rotation)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-beige-50 rounded border border-beige-200/60">
            <span className="text-[10px] font-mono text-beige-400 block font-bold uppercase">Reading</span>
            <p className="font-bold text-beige-900 mt-1">Under the Sign of Saturn（土星照命）</p>
            <p className="text-[10px] text-beige-500">Susan Sontag</p>
          </div>
          <div className="p-3 bg-beige-50 rounded border border-beige-200/60">
            <span className="text-[10px] font-mono text-beige-400 block font-bold uppercase">Watching</span>
            <p className="font-bold text-beige-900 mt-1">The World of Love（世界的主人）</p>
            <p className="text-[10px] text-beige-500">Yoon Ga-eun</p>
          </div>
          <div className="p-3 bg-beige-50 rounded border border-beige-200/60">
            <span className="text-[10px] font-mono text-beige-400 block font-bold uppercase">Listening</span>
            <p className="font-bold text-beige-900 mt-1">Endangered Love</p>
            <p className="text-[10px] text-beige-500">Lee Chan hyuk</p>
          </div>
          <div className="p-3 bg-beige-50 rounded border border-beige-200/60">
            <span className="text-[10px] font-mono text-beige-400 block font-bold uppercase">Brewing</span>
            <p className="font-bold text-beige-900 mt-1">Hojicha (焙茶)</p>
            <p className="text-[10px] text-beige-500">Toasted Kyoto Leaves</p>
          </div>
        </div>
      </div>
    </div>
  );
}
