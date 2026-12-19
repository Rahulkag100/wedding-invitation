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
      class="relative flex flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-28"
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

        <!-- Scratch to Reveal Card -->
        <div appRevealOnScroll [revealDelay]="200" class="flex w-full flex-col items-center gap-5">
          <div
            class="relative w-full select-none overflow-hidden rounded-sm"
            style="
              border: 1px solid #d5a64a;
              aspect-ratio: 16 / 7;
              background: rgb(255, 246, 230);
              box-shadow: 0 10px 30px rgba(107, 24, 48, 0.22),
                0 0 0 1px rgba(155, 118, 47, 0.18) inset;
            "
          >
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
              @if (revealed()) {
                <div
                  class="flex flex-col items-center gap-2"
                  style="animation: scaleFadeIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) both"
                >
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
              }
            </div>

            <canvas
              #scratchCanvas
              class="absolute inset-0 h-full w-full touch-none"
              [style.cursor]="revealed() ? 'default' : 'crosshair'"
              (mousedown)="onPointerDown()"
              (mouseup)="onPointerUp()"
              (mouseleave)="onPointerUp()"
              (mousemove)="onPointerMove($event)"
              (touchstart)="onTouchStart($event)"
              (touchend)="onPointerUp()"
              (touchmove)="onPointerMove($event)"
            ></canvas>
          </div>

          <p
            class="font-semibold uppercase tracking-[0.2em]"
            style="color: #7a1e16; font-size: clamp(0.8rem, 3vw, 0.95rem)"
          >
            {{ scratchHint() }}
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

  @ViewChild('scratchCanvas', { static: true })
  scratchCanvas!: ElementRef<HTMLCanvasElement>;

  readonly days = signal(0);
  readonly hours = signal(0);
  readonly minutes = signal(0);
  readonly seconds = signal(0);
  readonly status = signal<WeddingStatus>('upcoming');

  readonly scratchPct = signal(0);
  readonly revealed = signal(false);

  readonly countdownUnits = computed(() => [
    { label: 'Days', value: String(this.days()).padStart(2, '0') },
    { label: 'Hours', value: String(this.hours()).padStart(2, '0') },
    { label: 'Minutes', value: String(this.minutes()).padStart(2, '0') },
    { label: 'Seconds', value: String(this.seconds()).padStart(2, '0') },
  ]);

  readonly scratchHint = computed(() => {
    if (this.revealed()) return '✦ Save the Date ✦';
    const pct = this.scratchPct();
    if (pct < 10) return '✦  Scratch  ✦';
    if (pct < 30) return 'Keep Going...';
    return 'Almost There...';
  });

  private timerId: ReturnType<typeof setInterval> | null = null;
  private isDrawing = false;
  private lastSampleTime = 0;

  ngOnInit(): void {
    this.updateCountdown();
    this.timerId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngAfterViewInit(): void {
    this.paintScratchSurface();
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  onPointerDown(): void {
    this.isDrawing = true;
  }

  onPointerUp(): void {
    this.isDrawing = false;
  }

  onTouchStart(event: TouchEvent): void {
    this.isDrawing = true;
    this.onPointerMove(event);
  }

  onPointerMove(event: MouseEvent | TouchEvent): void {
    if (!this.isDrawing || this.revealed()) return;
    if ('touches' in event) {
      event.preventDefault();
    }

    const canvas = this.scratchCanvas.nativeElement;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const point = 'touches' in event ? event.touches[0] : event;
    if (!point || rect.width === 0 || rect.height === 0) return;

    const x = (point.clientX - rect.left) * (canvas.width / rect.width);
    const y = (point.clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    const now = performance.now();
    if (now - this.lastSampleTime < 80) return;
    this.lastSampleTime = now;

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) cleared++;
    }
    const pct = Math.round((cleared / (canvas.width * canvas.height)) * 100);
    this.scratchPct.set(pct);

    if (pct > 35 && !this.revealed()) {
      this.revealed.set(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.launchPetals();
    }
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

  private paintScratchSurface(): void {
    const canvas = this.scratchCanvas.nativeElement;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const w = (canvas.width = canvas.offsetWidth || 640);
    const h = (canvas.height = canvas.offsetHeight || 280);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#8a1c2b');
    grad.addColorStop(0.35, '#6b1424');
    grad.addColorStop(0.65, '#7f1a2a');
    grad.addColorStop(1, '#5a0f1c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(240, 200, 110, 0.07)';
    ctx.lineWidth = 1;
    for (let x = -h; x < w; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }
    ctx.restore();

    const goldBright = 'rgba(240, 200, 110, 0.9)';
    const goldSoft = 'rgba(240, 200, 110, 0.5)';
    const textGold = '#fbe7a6';

    for (let i = 0; i < 150; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.3 + 0.3, 0, Math.PI * 2);
      ctx.fillStyle = goldBright;
      ctx.globalAlpha = Math.random() * 0.55 + 0.15;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (let i = 0; i < 12; i++) {
      this.drawDiamondStar(ctx, Math.random() * w, Math.random() * h, Math.random() * 4 + 3, goldSoft);
    }

    ctx.save();
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.strokeStyle = goldSoft;
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 15, w - 30, h - 30);
    ctx.restore();

    this.drawDiamondStar(ctx, 9, 9, 6, goldBright);
    this.drawDiamondStar(ctx, w - 9, 9, 6, goldBright);
    this.drawDiamondStar(ctx, 9, h - 9, 6, goldBright);
    this.drawDiamondStar(ctx, w - 9, h - 9, 6, goldBright);

    const fontSize = Math.max(18, 0.07 * w);
    const drawLabel = () => {
      ctx.save();
      ctx.font = `800 ${fontSize}px 'Cinzel', serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(30, 4, 10, 0.65)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 2;
      ctx.lineWidth = Math.max(1.2, 0.04 * fontSize);
      ctx.strokeStyle = textGold;
      ctx.strokeText('✦  Scratch to Reveal  ✦', w / 2, h / 2);
      ctx.fillStyle = textGold;
      ctx.fillText('✦  Scratch to Reveal  ✦', w / 2, h / 2);
      ctx.restore();
    };

    if (document.fonts?.load) {
      document.fonts.load(`800 ${fontSize}px 'Cinzel'`).then(drawLabel).catch(drawLabel);
    } else {
      drawLabel();
    }
  }

  private drawDiamondStar(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    color: string
  ): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(0.25 * r, -0.25 * r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0.25 * r, 0.25 * r);
    ctx.lineTo(0, r);
    ctx.lineTo(-0.25 * r, 0.25 * r);
    ctx.lineTo(-r, 0);
    ctx.lineTo(-0.25 * r, -0.25 * r);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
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
    setTimeout(() => spawnBatch(20), 700);
    setTimeout(() => spawnBatch(14), 1600);
  }
}
