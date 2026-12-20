import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private audioEl: HTMLAudioElement | null = null;
  private userPaused = false;
  private cleanupUnlock: (() => void) | null = null;
  private cleanupCanPlay: (() => void) | null = null;
  readonly isPlaying = signal(false);
  readonly autoplayBlocked = signal(false);

  private readonly unlockEvents = [
    'pointerdown',
    'mousedown',
    'touchstart',
    'click',
    'touchend',
    'keydown',
  ] as const;

  register(el: HTMLAudioElement): () => void {
    this.clearUnlockListeners();
    this.clearCanPlayListener();
    this.audioEl = el;
    this.userPaused = false;
    this.autoplayBlocked.set(false);
    el.volume = 0.45;
    el.loop = true;
    el.muted = false;
    el.autoplay = true;

    const onPlay = () => {
      this.isPlaying.set(true);
      this.autoplayBlocked.set(false);
      this.clearUnlockListeners();
      this.clearCanPlayListener();
    };
    const onPause = () => this.isPlaying.set(false);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        this.attemptAutoplay();
      }
    };

    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibilityChange);
    }

    if (!el.paused) {
      this.isPlaying.set(true);
    } else {
      this.tryAutoplay();
    }

    return () => {
      this.clearUnlockListeners();
      this.clearCanPlayListener();
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      el.pause();
      if (this.audioEl === el) {
        this.audioEl = null;
      }
    };
  }

  attemptAutoplay(): void {
    this.tryAutoplay();
  }

  play(): void {
    const el = this.audioEl;
    if (!el) return;
    this.userPaused = false;
    el.muted = false;
    if (!el.paused) {
      this.autoplayBlocked.set(false);
      this.clearUnlockListeners();
      this.clearCanPlayListener();
      return;
    }
    el.play()
      ?.then(() => {
        this.autoplayBlocked.set(false);
        this.clearUnlockListeners();
        this.clearCanPlayListener();
      })
      .catch((err) => {
        console.warn('Background audio blocked:', err);
        this.autoplayBlocked.set(true);
        this.setupUnlockListeners();
      });
  }

  pause(): void {
    this.userPaused = true;
    this.autoplayBlocked.set(false);
    this.clearUnlockListeners();
    this.clearCanPlayListener();
    this.audioEl?.pause();
  }

  toggle(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  private tryAutoplay(): void {
    const el = this.audioEl;
    if (!el || this.userPaused || !el.paused) return;
    el.muted = false;
    el.play()
      ?.then(() => {
        this.autoplayBlocked.set(false);
        this.clearUnlockListeners();
        this.clearCanPlayListener();
      })
      .catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : '';
        if (name === 'NotAllowedError') {
          console.warn(
            'Autoplay blocked by browser policy; music will start on first interaction.'
          );
          this.autoplayBlocked.set(true);
          this.setupUnlockListeners();
        } else {
          this.setupCanPlayRetry();
          this.setupUnlockListeners();
        }
      });
  }

  private setupCanPlayRetry(): void {
    const el = this.audioEl;
    if (!el || this.cleanupCanPlay || this.userPaused) return;
    const onCanPlay = () => {
      this.clearCanPlayListener();
      this.tryAutoplay();
    };
    el.addEventListener('canplay', onCanPlay, { once: true });
    this.cleanupCanPlay = () => el.removeEventListener('canplay', onCanPlay);
  }

  private clearCanPlayListener(): void {
    this.cleanupCanPlay?.();
    this.cleanupCanPlay = null;
  }

  private setupUnlockListeners(): void {
    if (this.cleanupUnlock || this.userPaused || typeof window === 'undefined') return;

    const onInteract = (event: Event) => {
      if (this.userPaused) {
        this.clearUnlockListeners();
        return;
      }
      const target = event.target as Element | null;
      if (target?.closest?.('[data-music-control]')) {
        return;
      }
      const el = this.audioEl;
      if (!el) {
        this.clearUnlockListeners();
        return;
      }
      if (!el.paused) {
        this.autoplayBlocked.set(false);
        this.clearUnlockListeners();
        return;
      }
      el.muted = false;
      el.play()
        ?.then(() => {
          this.autoplayBlocked.set(false);
          this.clearUnlockListeners();
        })
        .catch(() => {
          // Wait for the next gesture accepted by the browser.
        });
    };

    for (const evt of this.unlockEvents) {
      window.addEventListener(evt, onInteract, { capture: true, passive: true });
    }

    this.cleanupUnlock = () => {
      for (const evt of this.unlockEvents) {
        window.removeEventListener(evt, onInteract, { capture: true });
      }
    };
  }

  private clearUnlockListeners(): void {
    this.cleanupUnlock?.();
    this.cleanupUnlock = null;
  }
}
