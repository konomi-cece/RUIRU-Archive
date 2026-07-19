/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DiaryEntry } from '../types';
import { INITIAL_DIARY_ENTRIES } from '../data';
import { Calendar, Cloud, Sun, CloudRain, Snowflake, Wind, Plus, Trash2, BookOpen, PenTool, Lock, Eye, EyeOff } from 'lucide-react';

export default function DiaryView() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isPrivate, setIsPrivate] = useState(() => {
    return localStorage.getItem('ruiru_diary_private') === 'true';
  });

  // Form fields
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [weather, setWeather] = useState<'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'windy'>('sunny');
  const [mood, setMood] = useState<'peaceful' | 'inspired' | 'thoughtful' | 'happy' | 'cozy' | 'melancholy'>('peaceful');

  // Load merged diaries
  useEffect(() => {
    const saved = localStorage.getItem('ruiru_diaries');
    if (saved) {
      setEntries(JSON.parse(saved));
    } else {
      setEntries(INITIAL_DIARY_ENTRIES);
      localStorage.setItem('ruiru_diaries', JSON.stringify(INITIAL_DIARY_ENTRIES));
    }
  }, []);

  const weatherIcons = {
    sunny: { icon: Sun, label: 'Sunny ☀️', color: 'text-amber-500' },
    cloudy: { icon: Cloud, label: 'Cloudy ☁️', color: 'text-slate-400' },
    rainy: { icon: CloudRain, label: 'Rainy 🌧️', color: 'text-blue-400' },
    snowy: { icon: Snowflake, label: 'Snowy ❄️', color: 'text-sky-300' },
    windy: { icon: Wind, label: 'Windy 💨', color: 'text-teal-400' },
  };

  const moodLabels = {
    peaceful: 'Peaceful 🍃',
    inspired: 'Inspired ✨',
    thoughtful: 'Thoughtful 💭',
    happy: 'Happy 😄',
    cozy: 'Cozy ☕',
    melancholy: 'Melancholy 🌧️',
  };

  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} (${days[now.getDay()]})`;
    const formattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newEntry: DiaryEntry = {
      id: `diary-custom-${Date.now()}`,
      date: formattedDate,
      time: formattedTime,
      weather,
      mood,
      title: title.trim(),
      content: content.trim()
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('ruiru_diaries', JSON.stringify(updated));

    // Reset Form
    setTitle('');
    setContent('');
    setWeather('sunny');
    setMood('peaceful');
    setShowForm(false);
  };

  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    localStorage.setItem('ruiru_diaries', JSON.stringify(updated));
  };

  const handleTogglePrivate = () => {
    const next = !isPrivate;
    setIsPrivate(next);
    localStorage.setItem('ruiru_diary_private', String(next));
  };

  return (
    <div className="space-y-6">
      {/* Tab Title Area */}
      <div className="flex items-center justify-between border-b border-beige-300 pb-3">
        <div>
          <h2 className="font-serif font-bold text-xl text-beige-900 tracking-wide">Daily Diary</h2>
          <p className="text-[11px] font-mono text-beige-400 uppercase mt-0.5 tracking-wider">A slow record of ordinary life feelings</p>
        </div>

        {/* Header controls */}
        <div className="flex items-center gap-2">
          {/* Private / Open mode toggle */}
          <button
            id="btn-toggle-diary-privacy"
            onClick={handleTogglePrivate}
            title={isPrivate ? 'Switch to Open mode' : 'Switch to Private mode'}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-all shadow-sm border ${
              isPrivate
                ? 'bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100'
                : 'bg-beige-50 border-beige-300 text-beige-500 hover:bg-beige-100'
            }`}
          >
            {isPrivate ? <Lock size={11} /> : <Eye size={11} />}
            <span>{isPrivate ? 'Private' : 'Open'}</span>
          </button>

          {/* Toggle entry form button */}
          <button
            id="btn-toggle-diary-form"
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-beige-900 text-beige-100 hover:bg-beige-800 text-xs font-medium rounded-full transition-colors shadow-sm"
          >
            {showForm ? <BookOpen size={13} /> : <Plus size={13} />}
            <span>{showForm ? 'View Diaries' : 'Write Log'}</span>
          </button>
        </div>
      </div>

      {/* Private Mode Lock Screen */}
      {isPrivate ? (
        <div className="bg-white border border-beige-300 rounded-xl p-12 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-beige-100 flex items-center justify-center">
            <Lock size={28} className="text-beige-400" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-beige-800">Private Diary</h3>
            <p className="text-xs text-beige-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
              This diary is currently set to private mode. Toggle the switch above to open it to visitors.
            </p>
          </div>
          <button
            onClick={handleTogglePrivate}
            className="flex items-center gap-1.5 px-4 py-2 bg-naver-green hover:bg-naver-green/90 text-white text-xs font-semibold rounded-full transition-colors shadow-sm"
          >
            <EyeOff size={12} />
            <span>Switch to Open</span>
          </button>
        </div>
      ) : (
        <div>
          {/* Diary Creation Form */}
          {showForm && (
            <form
              id="diary-form"
              onSubmit={handleCreateEntry}
              className="bg-white border border-beige-300 rounded-xl p-5 shadow-sm space-y-4 animate-fadeIn"
            >
              <div className="flex items-center gap-2 text-naver-green text-xs font-mono font-bold pb-2 border-b border-dashed border-beige-200">
                <PenTool size={13} />
                <span>RECORDING TODAY'S TEMPO</span>
              </div>

              {/* Form Title */}
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Diary Title</label>
                <input
                  type="text"
                  placeholder="e.g. Afternoon stroll in the autumn garden..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-sm bg-beige-50 border border-beige-300 rounded-lg p-2.5 text-beige-900 placeholder:text-beige-400 focus:outline-none focus:ring-1 focus:ring-beige-400"
                  required
                />
              </div>

              {/* Selectors Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Weather Selection */}
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Weather Tone</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(weatherIcons) as Array<keyof typeof weatherIcons>).map((wKey) => {
                      const item = weatherIcons[wKey];
                      const IconComp = item.icon;
                      const isSelected = weather === wKey;
                      return (
                        <button
                          key={wKey}
                          type="button"
                          onClick={() => setWeather(wKey)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 border rounded-lg text-xs transition-colors ${isSelected ? 'bg-beige-100 border-beige-800 text-beige-950 font-semibold' : 'bg-white hover:bg-beige-50 border-beige-300 text-beige-600'}`}
                        >
                          <IconComp size={12} className={item.color} />
                          <span>{wKey}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mood Selection */}
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Emotional Hue</label>
                  <select
                    value={mood}
                    onChange={(e: any) => setMood(e.target.value)}
                    className="w-full text-xs bg-beige-50 border border-beige-300 rounded-lg p-2.5 text-beige-900 focus:outline-none focus:ring-1 focus:ring-beige-400"
                  >
                    {Object.entries(moodLabels).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Content Entry */}
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-mono font-bold text-beige-400">Journal Content</label>
                <textarea
                  placeholder="What moved your heart today? Describe the light, sounds, music, or small thoughts..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full h-32 text-sm bg-beige-50 border border-beige-300 rounded-lg p-2.5 text-beige-900 placeholder:text-beige-400 focus:outline-none focus:ring-1 focus:ring-beige-400 resize-none font-serif-korean"
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-1.5 border border-beige-300 text-beige-600 hover:bg-beige-50 text-xs rounded-full transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-naver-green hover:bg-naver-green/90 text-white text-xs font-semibold rounded-full transition-colors shadow-sm"
                >
                  Archive Entry
                </button>
              </div>
            </form>
          )}

          {/* Diary Ledger Displays */}
          <div className="space-y-6 mt-6">
            {entries.length === 0 ? (
              <div className="bg-white border border-beige-300 rounded-xl p-8 text-center text-beige-400">
                <Calendar size={32} className="mx-auto text-beige-300 mb-2.5" />
                <p className="text-sm font-serif">No diaries saved in the archive yet.</p>
              </div>
            ) : (
              entries.map((entry) => {
                const WeatherIcon = weatherIcons[entry.weather]?.icon || Sun;
                return (
                  <div
                    key={entry.id}
                    className="group relative bg-white border border-beige-300 rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row"
                  >
                    {/* Left Margin / Notebook Header */}
                    <div className="bg-beige-50 md:w-44 border-b md:border-b-0 md:border-r border-beige-200 p-4 shrink-0 flex md:flex-col justify-between text-xs font-mono">
                      <div className="space-y-2">
                        {/* Timestamp */}
                        <div className="text-beige-800 font-bold tracking-tight">
                          {entry.date}
                        </div>
                        <div className="text-[10px] text-beige-400">
                          at {entry.time}
                        </div>
                      </div>

                      {/* Stamps Column */}
                      <div className="flex items-center md:items-start gap-3 md:gap-2 md:flex-col mt-2 md:mt-4">
                        {/* Weather Stamp */}
                        <div className="flex items-center gap-1 text-[11px] text-beige-600 bg-white border border-beige-200/60 px-2 py-0.5 rounded-full shadow-2xs">
                          <WeatherIcon size={11} className={weatherIcons[entry.weather]?.color} />
                          <span className="capitalize">{entry.weather}</span>
                        </div>

                        {/* Mood Stamp */}
                        <div className="text-[11px] text-beige-600 bg-white border border-beige-200/60 px-2 py-0.5 rounded-full shadow-2xs">
                          <span>{moodLabels[entry.mood] || entry.mood}</span>
                        </div>
                      </div>
                    </div>

                    {/* Main Entry Body */}
                    <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                      {/* Title & Trash Row */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif-korean font-bold text-base text-beige-950">
                            {entry.title}
                          </h4>
                          {entry.id.startsWith('diary-custom-') && (
                            <button
                              id={`btn-delete-diary-${entry.id}`}
                              onClick={() => handleDeleteEntry(entry.id)}
                              className="p-1 rounded text-beige-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                              title="Delete Entry"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>

                        {/* Content text stylized on lined writing paper */}
                        <p className="text-xs text-beige-800 font-serif-korean leading-relaxed text-justify whitespace-pre-line tracking-wide bg-notebook-lines bg-[size:100%_1.7rem] pt-1">
                          {entry.content}
                        </p>
                      </div>

                      <div className="mt-5 text-[9px] font-mono text-beige-300 text-right uppercase tracking-wider select-none">
                        © Ruiru's Private Ledger
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
