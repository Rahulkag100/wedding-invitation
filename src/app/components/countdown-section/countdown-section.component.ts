import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

type WeddingStatus = 'upcoming' | 'today' | 'past';

const PETAL_EMOJIS = ['🌸', '🌺', '🪷', '🌹', '💮', '🌼', '🌷', '🥀'];

@Component({
  selector: 'app-countdown-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      class="relative flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-6 sm:py-8"
    >
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: radial-gradient(
            ellipse 60% 45% at 50% 40%,
            var(--color-ambient-glow) 0%,
            var(--color-ambient-glow-soft) 40%,
            transparent 72%
          );
        "
      ></div>

      <div class="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <p
          appRevealOnScroll
          class="mb-8 max-w-xs font-cinzel uppercase sm:max-w-none"
          style="
            font-size: clamp(0.95rem, 3.2vw, 1.2rem);
            letter-spacing: 0.3em;
            line-height: 1.7;
            color: var(--color-gold-dark);
            font-weight: 700;
          "
        >
          {{ config.countdownTagline }}
        </p>

        <!-- Countdown Units -->
        <div appRevealOnScroll [revealDelay]="110" class="mb-8 flex items-start justify-center gap-2 sm:gap-5">
          @for (unit of countdownUnits(); track unit.label; let isLast = $last) {
            <div class="flex flex-col items-center gap-3">
              <div class="relative flex items-center justify-center">
                <div
                  class="absolute inset-0 rounded-sm"
                  style="
                    background: radial-gradient(
                      ellipse 65% 50% at 50% 50%,
                      var(--color-ambient-glow) 0%,
                      var(--color-rose-wash) 45%,
                      transparent 70%
                    );
                  "
                ></div>
                <div
                  class="perf-card relative flex items-center justify-center"
                  style="
                    width: clamp(68px, 20vw, 112px);
                    height: clamp(84px, 24vw, 128px);
                    border: 1px solid var(--color-gold-border-md);
                    background: rgba(255, 246, 238, 0.96);
                    box-shadow: 0 4px 18px var(--color-gold-glow-20);
                  "
                >
                  <span
                    class="absolute left-1.5 top-1.5 h-3 w-3 border-l border-t"
                    style="border-color: var(--color-gold-dim)"
                  ></span>
                  <span
                    class="absolute right-1.5 top-1.5 h-3 w-3 border-r border-t"
                    style="border-color: var(--color-gold-dim)"
                  ></span>
                  <span
                    class="absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l"
                    style="border-color: var(--color-gold-dim)"
                  ></span>
                  <span
                    class="absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r"
                    style="border-color: var(--color-gold-dim)"
                  ></span>
                  <span
                    class="font-display tabular-nums"
                    style="
                      font-size: clamp(2.3rem, 8.5vw, 4rem);
                      line-height: 1;
                      letter-spacing: -0.03em;
                      color: var(--color-cream);
                      font-weight: 600;
                    "
                  >
                    {{ unit.value }}
                  </span>
                </div>
              </div>
              <span
                class="font-cinzel uppercase"
                style="
                  font-size: clamp(0.64rem, 2.3vw, 0.8rem);
                  letter-spacing: 0.2em;
                  color: var(--color-gold-dark);
                  font-weight: 700;
                "
              >
                {{ unit.label }}
              </span>
            </div>

            @if (!isLast) {
              <div class="mb-10 hidden flex-col gap-2 self-center sm:flex">
                <span
                  class="block h-1.5 w-1.5 rounded-full"
                  style="background: var(--color-rose-accent); opacity: 0.9"
                ></span>
                <span
                  class="block h-1.5 w-1.5 rounded-full"
                  style="background: var(--color-rose-accent); opacity: 0.5"
                ></span>
              </div>
            }
          }
        </div>

        <!-- Status Message for Today / Past -->
        @if (status() === 'past') {
          <div class="mb-4 flex flex-col items-center gap-4 px-4">
            <p
              class="font-cinzel uppercase"
              style="
                font-size: clamp(0.75rem, 2vw, 0.9rem);
                letter-spacing: 0.3em;
                color: var(--color-gold-dark);
                font-weight: 700;
              "
            >
              {{ config.pastMessage.badge }}
            </p>
            <p
              class="font-display"
              style="
                font-size: clamp(2rem, 6vw, 3rem);
                letter-spacing: -0.02em;
                line-height: 1.2;
                color: var(--color-cream);
                font-weight: 600;
              "
            >
              {{ config.coupleTitle }}
            </p>
            <p
              class="font-body"
              style="
                font-size: clamp(1.05rem, 2.8vw, 1.25rem);
                color: var(--color-cream);
                max-width: 26rem;
                line-height: 1.7;
              "
            >
              {{ config.pastMessage.line1 }}<br />
              {{ config.pastMessage.line2 }}
            </p>
          </div>
        } @else if (status() === 'today') {
          <p
            class="mb-4 font-display"
            style="
              font-size: clamp(1.7rem, 5vw, 2.5rem);
              letter-spacing: -0.01em;
              color: var(--color-gold-dark);
              font-weight: 600;
            "
          >
            Today is the day ✦
          </p>
        }

        <!-- Save the Date Card -->
        <div
          #saveDateCard
          appRevealOnScroll
          [revealDelay]="200"
          class="flex w-full flex-col items-center gap-5"
        >
          <div
            class="relative w-full overflow-hidden rounded-sm"
            style="
              border: 1px solid #d5a64a;
              aspect-ratio: 16 / 7;
              background: rgb(255, 246, 230);
              box-shadow: 0 10px 30px rgba(107, 24, 48, 0.22),
                0 0 0 1px rgba(155, 118, 47, 0.18) inset;
            "
          >
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <p
                class="font-cinzel font-bold uppercase tracking-[0.45em]"
                style="
                  font-size: clamp(0.6rem, 1.6vw, 0.75rem);
                  padding-left: 0.45em;
                  color: #98600e;
                "
              >
                {{ config.scratchDateDay }}
              </p>
              <h2
                class="font-display text-gold-heading-strong"
                style="
                  font-size: clamp(2.1rem, 7.5vw, 3.6rem);
                  font-weight: 700;
                  line-height: 1;
                  letter-spacing: -0.02em;
                "
              >
                {{ config.scratchDateText }}
              </h2>
            </div>
          </div>

          <p
            class="font-semibold uppercase tracking-[0.2em]"
            style="color: #7a1e16; font-size: clamp(0.8rem, 3vw, 0.95rem)"
          >
            ✦ Save the Date ✦
          </p>
        </div>

        <!-- Add To Calendar -->
        <div appRevealOnScroll [revealDelay]="260" class="mt-8">
          <a
            [href]="config.calendarUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative inline-flex items-center gap-3 overflow-hidden px-8 py-3.5 transition-transform active:scale-97"
            style="border: 1px solid var(--color-gold-border-md)"
          >
            <span
              class="absolute inset-0 -translate-x-full -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-full"
              style="
                background: linear-gradient(
                  105deg,
                  transparent 30%,
                  var(--color-gold-glow-16) 50%,
                  transparent 70%
                );
              "
            ></span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-gold-dark)"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="relative shrink-0 transition-colors duration-300"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span
              class="relative font-cinzel uppercase tracking-[0.42em]"
              style="font-size: clamp(0.65rem, 1.8vw, 0.72rem); color: var(--color-gold-dark)"
            >
              Add To Calendar
            </span>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class CountdownSectionComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly config = WEDDING_CONFIG;

  @ViewChild('saveDateCard', { static: true })
  saveDateCard!: ElementRef<HTMLElement>;

  readonly days = signal(0);
  readonly hours = signal(0);
  readonly minutes = signal(0);
  readonly seconds = signal(0);
  readonly status = signal<WeddingStatus>('upcoming');

  readonly countdownUnits = computed(() => [
    { label: 'Days', value: String(this.days()).padStart(2, '0') },
    { label: 'Hours', value: String(this.hours()).padStart(2, '0') },
    { label: 'Minutes', value: String(this.minutes()).padStart(2, '0') },
    { label: 'Seconds', value: String(this.seconds()).padStart(2, '0') },
  ]);

  private timerId: ReturnType<typeof setInterval> | null = null;
  private petalTimeouts: ReturnType<typeof setTimeout>[] = [];
  private observer: IntersectionObserver | null = null;
  private petalsLaunched = false;

  ngOnInit(): void {
    this.updateCountdown();
    this.timerId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !this.petalsLaunched) {
          this.petalsLaunched = true;
          this.observer?.disconnect();
          this.observer = null;
          this.launchPetals();
        }
      },
      { threshold: 0.35 }
    );

    this.observer.observe(this.saveDateCard.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
    this.observer?.disconnect();
    this.observer = null;
    for (const id of this.petalTimeouts) {
      clearTimeout(id);
    }
    this.petalTimeouts = [];
  }

  private updateCountdown(): void {
    const target = new Date(this.config.weddingDateIso);
    const now = new Date();
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
    } else {
      this.days.set(Math.floor(diff / 86400000));
      this.hours.set(Math.floor((diff / 3600000) % 24));
      this.minutes.set(Math.floor((diff / 60000) % 60));
      this.seconds.set(Math.floor((diff / 1000) % 60));
    }

    const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const targetDate = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();

    if (todayDate === targetDate) {
      this.status.set('today');
    } else if (todayDate > targetDate) {
      this.status.set('past');
    } else {
      this.status.set('upcoming');
    }
  }

  private launchPetals(): void {
    const spawnBatch = (count: number) => {
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'wedding-petal';
        el.textContent = PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)];
        el.style.left = `${Math.random() * 100}vw`;
        el.style.fontSize = `${13 + Math.random() * 15}px`;
        el.style.animationDuration = `${2.6 + Math.random() * 2.4}s`;
        el.style.animationDelay = `${Math.random() * 1.8}s`;
        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
      }
    };

    spawnBatch(24);
    this.petalTimeouts.push(setTimeout(() => spawnBatch(20), 700));
    this.petalTimeouts.push(setTimeout(() => spawnBatch(14), 1600));
  }
}
