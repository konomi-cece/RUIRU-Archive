/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import tentAudio from '../../assets/audio/Tent.mp3';
import aboutABoyAudio from '../../assets/audio/about a boy (우리 애는요).mp3';

const TRACK_AUDIO: Record<string, string> = {
  'tent': tentAudio,
  'about-a-boy': aboutABoyAudio,
};

class BgmAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private currentTrack = '';

  constructor() {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.volume = 0.3;
  }

  public play(trackUrl: string = 'tent') {
    if (!this.audio) return;

    const src = TRACK_AUDIO[trackUrl];
    if (!src) {
      console.warn(`Unknown BGM track: ${trackUrl}`);
      return;
    }

    // Only update source if switching tracks
    if (this.currentTrack !== trackUrl) {
      this.audio.src = src;
      this.currentTrack = trackUrl;
    }

    if (this.audio.paused) {
      this.audio.play().catch((e) => {
        console.warn('BGM playback failed (user interaction needed):', e);
      });
    }
    this.isPlaying = true;
  }

  public pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  public getCurrentTrackId() {
    return this.currentTrack;
  }
}

export const lofiSynth = new BgmAudioPlayer();
