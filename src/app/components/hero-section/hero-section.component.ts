import {
  Component,
  ElementRef,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { AudioService } from '../../services/audio.service';
import { WEDDING_CONFIG } from '../../data/wedding.data';
import { LotusDividerComponent } from '../lotus-divider/lotus-divider.component';

type IntroPhase = 'idle' | 'playing' | 'ended';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [LotusDividerComponent],
  template: `
    <section
      class="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
      (click)="startIntro()"
    >
      <video
        #videoRef
        playsinline
        muted
        preload="auto"
        (ended)="finishIntro()"
        (error)="finishIntro()"
        class="absolute inset-0 h-full w-full object-cover object-center"
        style="transform: scale(1.02)"
      >
        <source src="/video/intro.mp4" type="video/mp4" />
      </video>

      <!-- Subtle Skip button while intro video is playing -->
      @if (phase() === 'playing') {
        <button
          type="button"
          (click)="skipIntro($event)"
          class="fixed bottom-6 right-5 z-30 border px-4 py-2 font-cinzel text-[0.65rem] uppercase tracking-[0.26em] text-gold-light backdrop-blur-md transition-opacity hover:opacity-85 sm:bottom-8 sm:right-7"
          style="
            border-color: rgba(200, 164, 93, 0.35);
            background: rgba(18, 11, 8, 0.65);
          "
        >
          Skip Intro ›
        </button>
      }

      <!-- Initial Cover Card -->
      @if (phase() === 'idle') {
        <div
          class="absolute inset-0 z-20 flex flex-col items-center justify-center transition-opacity duration-700"
          style="animation: fadeInUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both"
        >
          <div class="absolute inset-0">
            <img
              src="/images/couple/invite-cover.webp"
              alt="Couple"
              class="h-full w-full object-cover object-[50%_0%] lg:object-[50%_0%]"
            />
          </div>

          <div class="absolute inset-0" style="background: var(--color-overlay-photo)"></div>
          <div
            class="absolute inset-0"
            style="
              background: linear-gradient(
                to top,
                color-mix(in srgb, var(--color-overlay-base) 96%, transparent) 0%,
                color-mix(in srgb, var(--color-overlay-base) 72%, transparent) 32%,
                color-mix(in srgb, var(--color-overlay-base) 18%, transparent) 62%,
                color-mix(in srgb, var(--color-overlay-base) 8%, transparent) 100%
              );
            "
          ></div>
          <div
            class="absolute inset-0"
            style="
              background: linear-gradient(
                to bottom,
                color-mix(in srgb, var(--color-overlay-base) 45%, transparent) 0%,
                transparent 30%
              );
            "
          ></div>
          <div
            class="pointer-events-none absolute inset-0"
            style="
              background: radial-gradient(
                ellipse 80% 60% at 50% 70%,
                var(--color-gold-glow-08) 0%,
                transparent 70%
              );
            "
          ></div>
          <div
            class="pointer-events-none absolute inset-0"
            style="
              opacity: 0.045;
              background-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23g)' opacity='1'/%3E%3C/svg%3E&quot;);
              background-size: 220px 220px;
              mix-blend-mode: overlay;
            "
          ></div>

          @for (cornerClass of cornerClasses; track cornerClass) {
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 512 512"
              [class]="'pointer-events-none absolute ' + cornerClass"
              style="color: var(--color-gold-glow-40)"
              height="18"
              width="18"
              aria-hidden="true"
            >
              <path
                d="M254.963 40.213c-37.634 31.356-62.038 67.976-77.916 109.394 8.544 12.5 16.607 25.44 24.228 38.594 15.642-5.553 32.468-8.587 49.995-8.587 17.886 0 35.046 3.156 50.96 8.93 9.07-14.52 18.652-28.856 28.89-42.66-15.736-38.504-39.406-74.025-76.157-105.67zM434.593 72.5c-46.74 28.5-83.334 74.49-114.616 123.826 21.934 11.372 40.696 28.023 54.636 48.244 23.212-22.514 48.206-44.643 75.58-66.82-.882-31.955-5.798-67.033-15.6-105.25zm-353.03 1.094c-9.435 37.96-14.433 72.695-15.74 104.27 23.62 20.078 45.453 40.406 65.78 61.603 13.77-18.29 31.614-33.345 52.194-43.774-28.336-48.245-62.472-92.77-102.234-122.1zm-54.59 96.7C9.708 278.34 31.295 358.165 72.27 411.517c22.427 29.2 50.77 50.62 82.128 64.363-20.892-35.934-25.973-76.777-16.613-116.112 4.668-19.617 12.848-38.864 24.274-57.09-38.14-48.11-82.083-90.01-135.087-132.383zm462.588.464c-59.87 45.918-108.408 90.682-151.36 138.615 9.625 17.744 16.24 36.16 19.722 54.732 7.08 37.78 1.012 76.134-18.31 109.926 32.2-14.254 62.005-35.988 86.51-65.214 44.98-53.64 72.394-132.675 63.44-238.058zM251.27 198.3c-44.09 0-83.025 21.667-106.764 54.954 9.898 10.856 19.428 21.973 28.64 33.42 18.55-24.415 43.224-46.48 73.372-64.422l5.072-3.02 4.906 3.286c30.383 20.345 54.374 44.323 71.65 70.185 10.638-11.774 21.61-23.376 33.012-34.85-23.354-35.875-63.803-59.552-109.888-59.552zm-.268 43.182c-51.58 32.272-84.19 77.032-95.035 122.612-10.94 45.97-.302 92.658 35.986 130.607h108.904c34.806-36.38 47.222-81.652 38.696-127.15-8.466-45.177-37.988-90.634-88.55-126.068z"
              />
            </svg>
          }

          <div
            class="pointer-events-none absolute"
            style="inset: clamp(14px, 4vw, 13px); border: 1px solid var(--color-gold-border)"
          ></div>

          <div
            class="relative z-10 flex w-full flex-col items-center justify-end px-6 pb-14 text-center sm:justify-center sm:pb-0"
            style="min-height: 100dvh"
          >
            <p
              class="mb-1.5"
              style="
                font-size: clamp(1.8rem, 4vw, 2.8rem);
                color: var(--color-gold-accent);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both;
              "
            >
              <span class="opacity-75">ॐ</span>
            </p>
            <p
              class="mb-2 font-display italic"
              style="
                font-size: clamp(1.2rem, 3.8vw, 1.7rem);
                color: var(--color-gold-accent);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both;
              "
            >
              {{ config.sanskritGreeting }}
            </p>
            <p
              class="mb-7 font-cinzel uppercase tracking-[0.28em]"
              style="
                font-size: clamp(0.58rem, 1.9vw, 0.7rem);
                color: var(--color-gold-accent);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.65s both;
              "
            >
              {{ config.englishBlessing }}
            </p>
            <h1
              class="font-display"
              style="
                font-size: clamp(3.8rem, 14vw, 8.5rem);
                line-height: 0.88;
                letter-spacing: -0.03em;
                color: var(--color-name-text);
                text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8), 0 8px 40px rgba(0, 0, 0, 0.5);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.8s both;
              "
            >
              {{ config.groomFirst }}
            </h1>
            <div
              class="my-1 font-display italic"
              style="
                font-size: clamp(1.5rem, 4vw, 2.8rem);
                color: var(--color-gold-accent);
                animation: fadeInUp 1.2s ease-out 0.95s both;
              "
            >
              ❦
            </div>
            <h1
              class="font-display"
              style="
                font-size: clamp(3.8rem, 14vw, 8.5rem);
                line-height: 0.88;
                letter-spacing: -0.03em;
                color: var(--color-name-text);
                text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8), 0 8px 40px rgba(0, 0, 0, 0.5);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 1.05s both;
              "
            >
              {{ config.brideFirst }}
            </h1>

            <div style="animation: fadeInUp 1.2s ease-out 1.2s both">
              <app-lotus-divider marginClass="my-6" />
            </div>

            <p
              class="mt-1.5 font-cinzel uppercase tracking-[0.28em]"
              style="
                font-size: clamp(0.62rem, 2.2vw, 0.75rem);
                color: var(--color-gold-accent);
                animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 1.35s both;
              "
            >
              {{ config.heroSubtitle }}
            </p>

            <div
              class="mt-10"
              style="animation: fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) 1.5s both"
            >
              <button
                type="button"
                class="group relative overflow-hidden px-10 py-4 transition-transform active:scale-96"
                style="border: 1px solid var(--color-gold-border-md)"
              >
                <span
                  class="absolute inset-0 -translate-x-full -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-full"
                  style="
                    background: linear-gradient(
                      105deg,
                      transparent 30%,
                      var(--color-gold-shimmer) 50%,
                      transparent 70%
                    );
                  "
                ></span>
                <span
                  class="relative block whitespace-nowrap text-center font-bold uppercase leading-snug text-gold-light"
                  style="
                    font-size: clamp(0.95rem, 4vw, 1.12rem);
                    letter-spacing: 0.18em;
                    padding-left: 0.18em;
                    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
                  "
                >
                  Open Invite
                </span>
              </button>
            </div>
          </div>
        </div>
      }

      <!-- Post-Video Ganesha Blessing & Invite Reveal -->
      @if (phase() === 'ended') {
        <div class="relative z-20 flex w-full flex-col items-center px-6 py-10 text-center sm:px-10">
          <div
            class="pointer-events-none absolute inset-0 -z-10"
            style="background: radial-gradient(65% 65% at 50% 52%, rgba(22, 9, 5, 0.56) 0%, transparent 76%)"
          ></div>

          <!-- Ganesha Emblem -->
          <div
            class="relative mb-6 flex items-center justify-center sm:mb-8"
            style="
              width: clamp(130px, 24vw, 220px);
              height: clamp(130px, 24vw, 220px);
              animation: scaleFadeIn 2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
            "
          >
            <div
              class="absolute inset-0 rounded-full"
              style="
                background: radial-gradient(
                  ellipse 80% 80% at 50% 55%,
                  rgba(200, 164, 93, 0.38) 0%,
                  transparent 70%
                );
                filter: blur(12px);
                transform: scale(1.3);
              "
            ></div>
            <img
              src="/images/ganesha.png"
              alt="श्री गणेशाय नमः"
              decoding="async"
              class="relative h-full w-full object-contain"
              style="
                filter: drop-shadow(0 0 18px rgba(200, 164, 93, 0.7))
                  drop-shadow(0 0 6px rgba(255, 215, 80, 0.55));
              "
            />
          </div>

          <p
            class="mb-6 mt-1 font-cinzel uppercase tracking-[0.65em]"
            style="
              font-size: clamp(0.54rem, 1.7vw, 0.72rem);
              color: #f7dc88;
              text-shadow: 0 1px 8px rgba(24, 8, 4, 0.95);
              animation: fadeInUp 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
            "
          >
            {{ config.locationLabel }}
          </p>

          <h1
            class="font-display"
            style="
              font-size: clamp(2.4rem, 7vw, 5.8rem);
              line-height: 1.08;
              letter-spacing: -0.02em;
              max-width: 16ch;
              background-image: linear-gradient(180deg, #fff3c4 0%, #f4ca64 52%, #d49a2a 100%);
              -webkit-background-clip: text;
              background-clip: text;
              -webkit-text-fill-color: transparent;
              color: #f4ca64;
              filter: drop-shadow(0 2px 10px rgba(24, 8, 4, 0.92))
                drop-shadow(0 6px 24px rgba(0, 0, 0, 0.65));
              animation: fadeInUp 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.75s both;
            "
          >
            {{ config.revealHeadline }}
          </h1>

          <div
            class="mt-10 flex items-center gap-4"
            style="animation: fadeInUp 1.6s ease-out 1s both"
          >
            <span
              class="block h-px w-14 sm:w-20"
              style="background: linear-gradient(to right, transparent, var(--color-gold-line), transparent)"
            ></span>
            <span style="display: block; width: 14px; height: 1.5px; background: var(--color-gold-line)"></span>
            <span
              class="block h-px w-14 sm:w-20"
              style="background: linear-gradient(to right, transparent, var(--color-gold-line), transparent)"
            ></span>
          </div>
        </div>

        <!-- Scroll Down Prompt (always visible on the hero reveal screen) -->
        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 bg-linear-to-t from-black/75 via-black/35 to-transparent"
        ></div>
        <button
          type="button"
          (click)="scrollToInvite($event)"
          aria-label="Scroll down"
          class="absolute bottom-[7%] left-1/2 z-30 -translate-x-1/2"
          style="animation: fadeInUp 0.9s ease-out 1.6s both"
        >
          <div
            class="flex flex-col items-center gap-3"
            style="animation: floatBob 1.6s ease-in-out infinite"
          >
            <div
              class="relative h-14 w-9 rounded-full border-2 border-[#E8C872]"
              style="
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
                box-shadow: 0 0 18px 4px rgba(232, 200, 114, 0.5);
              "
            >
              <span
                class="absolute left-1/2 top-2.5 h-2.5 w-2.5 rounded-full bg-[#E8C872]"
                style="animation: scrollDot 1.8s ease-in-out infinite"
              ></span>
            </div>
            <span
              class="font-serif text-[14px] font-bold uppercase tracking-[0.3em] text-[#E8C872]"
              style="text-shadow: 0 0 10px rgba(0, 0, 0, 0.9), 0 2px 8px rgba(0, 0, 0, 0.9)"
            >
              Scroll Down
            </span>
            <div class="flex flex-col items-center">
              <svg
                width="28"
                height="16"
                viewBox="0 0 22 12"
                fill="none"
                stroke="#E8C872"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="
                  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.9));
                  animation: chevronPulse 1.6s ease-in-out infinite;
                "
              >
                <polyline points="2 2 11 10 20 2" />
              </svg>
              <svg
                width="28"
                height="16"
                viewBox="0 0 22 12"
                fill="none"
                stroke="#E8C872"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="-mt-2"
                style="
                  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.9));
                  animation: chevronPulse 1.6s ease-in-out 0.25s infinite;
                "
              >
                <polyline points="2 2 11 10 20 2" />
              </svg>
            </div>
          </div>
        </button>
      }
    </section>
  `,
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  private readonly audio = inject(AudioService);
  readonly config = WEDDING_CONFIG;
  readonly phase = signal<IntroPhase>('idle');

  @Output() introEnded = new EventEmitter<void>();
  @ViewChild('videoRef', { static: true }) videoRef!: ElementRef<HTMLVideoElement>;

  readonly cornerClasses = [
    'top-4 left-4 sm:top-7 sm:left-7 rotate-135',
    'top-4 right-4 sm:top-7 sm:right-7 rotate-225',
    'bottom-4 left-4 sm:bottom-7 sm:left-7 rotate-45',
    'bottom-4 right-4 sm:bottom-7 sm:right-7 -rotate-45',
  ];

  private autoOpenTimer: ReturnType<typeof setTimeout> | null = null;
  private autoScrollTimer: ReturnType<typeof setTimeout> | null = null;
  private cleanupScrollListeners: (() => void) | null = null;

  ngOnInit(): void {
    this.scheduleAutoOpen();
  }

  startIntro(fromAuto = false): void {
    if (this.phase() !== 'idle') return;
    this.clearAutoOpenTimer();
    if (fromAuto) {
      this.audio.attemptAutoplay();
    } else {
      this.audio.play();
    }
    const video = this.videoRef.nativeElement;
    video.muted = true;
    video.currentTime = 0;
    video
      .play()
      .then(() => this.phase.set('playing'))
      .catch(() => this.finishIntro());
  }

  reset(): void {
    this.clearAutoOpenTimer();
    this.cleanupScrollListeners?.();
    this.cleanupScrollListeners = null;
    const video = this.videoRef?.nativeElement;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    this.phase.set('idle');
    this.audio.pause();
    this.scheduleAutoOpen();
  }

  skipIntro(event: Event): void {
    event.stopPropagation();
    this.audio.play();
    const video = this.videoRef.nativeElement;
    video.pause();
    this.finishIntro(true);
  }

  finishIntro(immediateScroll = false): void {
    if (this.phase() === 'ended') return;
    this.clearAutoOpenTimer();
    this.phase.set('ended');
    if (!immediateScroll) {
      this.audio.attemptAutoplay();
    }
    this.introEnded.emit();

    if (immediateScroll) {
      this.scrollToInviteWhenReady('instant');
    } else {
      this.setupAutoScroll();
    }
  }

  private scheduleAutoOpen(): void {
    if (typeof window === 'undefined') return;
    this.clearAutoOpenTimer();
    this.autoOpenTimer = setTimeout(() => {
      this.startIntro(true);
    }, 4000);
  }

  private clearAutoOpenTimer(): void {
    if (this.autoOpenTimer !== null) {
      clearTimeout(this.autoOpenTimer);
      this.autoOpenTimer = null;
    }
  }

  scrollToInvite(event: Event): void {
    event.stopPropagation();
    this.audio.play();
    this.scrollToInviteWhenReady('smooth');
  }

  private scrollToInviteWhenReady(behavior: ScrollBehavior, attemptsLeft = 20): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const target = document.getElementById('invite');
    const htmlOverflow = window.getComputedStyle(document.documentElement).overflowY;

    if (target && htmlOverflow !== 'hidden') {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
      window.scrollTo({ top, behavior });
      return;
    }

    if (attemptsLeft > 0) {
      requestAnimationFrame(() => this.scrollToInviteWhenReady(behavior, attemptsLeft - 1));
    } else {
      window.scrollTo({ top: window.innerHeight, behavior });
    }
  }

  private setupAutoScroll(): void {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cancelTimer = () => {
      if (this.autoScrollTimer !== null) {
        clearTimeout(this.autoScrollTimer);
        this.autoScrollTimer = null;
      }
    };

    const onScroll = () => {
      if (window.scrollY > 30) cancelTimer();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', cancelTimer, { passive: true });
    window.addEventListener('touchstart', cancelTimer, { passive: true });
    window.addEventListener('touchmove', cancelTimer, { passive: true });
    window.addEventListener('pointerdown', cancelTimer, { passive: true });
    window.addEventListener('keydown', cancelTimer);

    this.cleanupScrollListeners = () => {
      cancelTimer();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', cancelTimer);
      window.removeEventListener('touchstart', cancelTimer);
      window.removeEventListener('touchmove', cancelTimer);
      window.removeEventListener('pointerdown', cancelTimer);
      window.removeEventListener('keydown', cancelTimer);
    };

    this.autoScrollTimer = setTimeout(() => {
      if (window.scrollY <= 10) {
        this.scrollToInviteWhenReady(prefersReduced ? 'instant' : 'smooth');
      }
    }, 3000);
  }

  ngOnDestroy(): void {
    this.clearAutoOpenTimer();
    this.cleanupScrollListeners?.();
  }
}
