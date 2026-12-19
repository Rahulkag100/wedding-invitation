import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audioEl: HTMLAudioElement | null = null;
  readonly isPlaying = signal(false);

  register(el: HTMLAudioElement): () => void {
    this.audioEl = el;
    el.volume = 0.45;
    el.loop = true;

    const onPlay = () => this.isPlaying.set(true);
    const onPause = () => this.isPlaying.set(false);

    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);

    return () => {
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.pause();
      if (this.audioEl === el) {
        this.audioEl = null;
      }
    };
  }

  play(): void {
    const el = this.audioEl;
    if (!el) return;
    el.muted = false;
    el.play().catch((err) => console.warn('Background audio blocked:', err));
  }

  pause(): void {
    this.audioEl?.pause();
  }

  toggle(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }
}
