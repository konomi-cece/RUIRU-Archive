/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ActiveTab = 'home' | 'archive' | 'diary' | 'guestbook' | 'about';

export interface BlogPost {
  id: string;
  category: 'Film & Video' | 'Music & Culture' | 'Brand Projects' | 'Writing' | 'Writing/Review';
  title: string;
  date: string;
  description: string;
  coverImage: string;
  tags: string[];
  content: string[]; // split into paragraphs or sections for rich display
  videoLink?: { text: string; url: string };
}

export interface DiaryEntry {
  id: string;
  date: string; // "YYYY.MM.DD (Day)"
  time: string; // "14:20"
  weather: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'windy';
  mood: 'peaceful' | 'inspired' | 'thoughtful' | 'happy' | 'cozy' | 'melancholy';
  title: string;
  content: string;
}

export interface GuestbookMessage {
  id: string;
  nickname: string;
  avatarId: string; // identifier of a cute pixel style avatar
  date: string;
  content: string;
  isPrivate?: boolean;
}

export interface BgmTrack {
  id: string;
  title: string;
  artist: string;
  url: string; // track identifier passed to audio player
  duration: string;
  cover: string; // imported image path
}
