import { Component, OnDestroy, computed, signal } from '@angular/core';
import { COUPLE_GALLERY } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-couple-gallery',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      aria-labelledby="couple-gallery-heading"
      class="relative px-4 py-14 sm:px-6 sm:py-20"
    >
      <div class="mx-auto flex max-w-5xl flex-col items-center gap-8 sm:gap-10">
        <!-- Section Header -->
        <div appRevealOnScroll class="flex flex-col items-center gap-2 text-center">
          <div
            class="inline-flex items-center justify-center gap-3 rounded-full border border-[#C59B38] bg-[#6E1B1E] px-8 py-2 text-[#FFFDF7] shadow-sm"
          >
            <span class="text-xs text-[#C59B38]" aria-hidden="true">✦</span>
            <h2
              id="couple-gallery-heading"
              lang="hi"
              class="font-semibold tracking-wide text-[#FFFDF7]"
              style="
                font-family: var(--font-devanagari, var(--font-body, sans-serif));
                font-size: clamp(1rem, 3vw, 1.25rem);
              "
            >
              ॥ मधुर स्मृतियाँ ॥
            </h2>
            <span class="text-xs text-[#C59B38]" aria-hidden="true">✦</span>
          </div>

          <span
            class="pt-2 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
          >
            HARSH &amp; PRAGYA · MOMENTS TOGETHER
          </span>
        </div>

        <!-- Editorial Carousel Card -->
        <div
          appRevealOnScroll
          [revealThreshold]="0.06"
          [revealDelay]="120"
          class="perf-card w-full rounded-[12px] border border-[#D4BC8B] bg-[#FFFDF7] p-2 shadow-sm"
        >
          <div
            class="flex flex-col gap-4 rounded-[8px] border border-[#E8D9B8] bg-[#FFFDF7] p-3 sm:p-4 md:p-6"
          >
            <!-- Main Stage + Theme-Matched Caption -->
            <div
              class="overflow-hidden rounded-[8px] border border-[#E8D9B8] bg-[#F7EEDB] shadow-inner"
            >
              <div
                class="relative h-[400px] w-full overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#F7EEDB] to-[#EFE2C6] sm:h-[490px] md:h-[540px]"
                (touchstart)="onTouchStart($event)"
                (touchend)="onTouchEnd($event)"
              >
                <!-- Corner Filigree Ornaments -->
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute top-2 left-2 z-30 h-3 w-3 border-t border-l border-[#C59B38]"
                ></span>
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute top-2 right-2 z-30 h-3 w-3 border-t border-r border-[#C59B38]"
                ></span>

                @for (photo of photos; track photo.src; let i = $index) {
                  @if (i === currentIndex()) {
                    <figure
                      class="relative h-full w-full"
                      style="animation: fadeInUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both"
                    >
                      <!-- Warm parchment-tinted ambient fill so portrait/landscape photos blend seamlessly into the cream theme -->
                      <img
                        [src]="photo.src"
                        alt=""
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-25 blur-xl sepia-[0.18] sm:block"
                      />
                      <div
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 hidden bg-[#F7EEDB]/55 sm:block"
                      ></div>

                      <div class="relative z-10 h-full w-full">
                        <img
                          [src]="photo.src"
                          [alt]="photo.alt"
                          decoding="async"
                          class="block h-full w-full object-cover object-[50%_20%] sepia-[0.08] saturate-[0.94] contrast-[0.98] sm:object-contain"
                        />
                        <!-- Cohesive warm ivory & antique-gold tone veil unifying light/cool photos with the theme -->
                        <div
                          aria-hidden="true"
                          class="pointer-events-none absolute inset-0"
                          style="
                            background: linear-gradient(
                              180deg,
                              rgba(253, 248, 236, 0.12) 0%,
                              rgba(197, 155, 56, 0.08) 55%,
                              rgba(247, 238, 219, 0.32) 100%
                            );
                            box-shadow: inset 0 0 42px rgba(247, 238, 219, 0.45);
                          "
                        ></div>
                      </div>
                    </figure>
                  }
                }

                <!-- Prev / Next Controls -->
                <button
                  type="button"
                  (click)="prev()"
                  aria-label="Previous couple photo"
                  class="absolute left-3 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4BC8B] bg-[#FFFDF7]/92 text-[#6E1B1E] shadow-sm transition-colors duration-200 hover:bg-[#F7EEDB]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-5 w-5"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <button
                  type="button"
                  (click)="next()"
                  aria-label="Next couple photo"
                  class="absolute right-3 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4BC8B] bg-[#FFFDF7]/92 text-[#6E1B1E] shadow-sm transition-colors duration-200 hover:bg-[#F7EEDB]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-5 w-5"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <!-- Heritage Cream Caption Footer (consistent with celebration cards) -->
              <figcaption
                class="flex flex-col justify-between gap-1 border-t border-[#E8D9B8] bg-[#F7EEDB] px-4 py-3 sm:px-6 sm:py-3.5 md:flex-row md:items-end"
              >
                <div class="flex flex-col gap-0.5">
                  <span
                    class="font-body text-[11px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16] sm:text-[12px]"
                  >
                    {{ currentPhoto().tag }}
                  </span>
                  <p
                    class="font-display text-[21px] font-semibold leading-[28px] text-[#6E1B1E] sm:text-[26px] sm:leading-[34px]"
                  >
                    {{ currentPhoto().title }}
                  </p>
                </div>
                <span
                  lang="hi"
                  class="text-[13px] leading-[20px] text-[#645044] sm:text-[14px]"
                  style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                >
                  {{ currentPhoto().hindiCaption }}
                </span>
              </figcaption>
            </div>

            <!-- Thumbnail & Dot Bar -->
            <div
              class="flex flex-col items-center justify-between gap-4 pt-1 sm:flex-row"
            >
              <div class="grid w-full grid-cols-6 gap-2 sm:w-auto">
                @for (photo of photos; track photo.src; let i = $index) {
                  <button
                    type="button"
                    (click)="goTo(i)"
                    [attr.aria-label]="'Show photo ' + (i + 1) + ': ' + photo.title"
                    [class]="
                      'aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#F7EEDB] transition-opacity duration-200 sm:w-16 md:w-20 ' +
                      (i === currentIndex()
                        ? 'border-2 border-[#C59B38] opacity-100'
                        : 'border border-[#E8D9B8] opacity-65 hover:opacity-100')
                    "
                  >
                    <img
                      [src]="photo.src"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      class="block h-full w-full object-cover object-[50%_20%] sepia-[0.08] saturate-[0.94] contrast-[0.98]"
                    />
                  </button>
                }
              </div>

              <div
                class="flex items-center gap-2"
                role="tablist"
                aria-label="Couple photo indicators"
              >
                @for (photo of photos; track photo.src; let i = $index) {
                  <button
                    type="button"
                    (click)="goTo(i)"
                    [attr.aria-label]="'Slide ' + (i + 1)"
                    [attr.aria-selected]="i === currentIndex()"
                    [class]="
                      'h-2 rounded-full transition-all duration-200 ' +
                      (i === currentIndex()
                        ? 'w-6 bg-[#6E1B1E]'
                        : 'w-2 bg-[#D4BC8B] hover:bg-[#7D5B16]')
                    "
                  ></button>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CoupleGalleryComponent implements OnDestroy {
  readonly photos = COUPLE_GALLERY;
  readonly currentIndex = signal(0);
  readonly currentPhoto = computed(() => this.photos[this.currentIndex()]);

  private touchStartX: number | null = null;
  private autoTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.autoTimer = setInterval(() => {
        this.currentIndex.update((i) => (i + 1) % this.photos.length);
      }, 5500);
    }
  }

  ngOnDestroy(): void {
    this.stopAutoAdvance();
  }

  prev(): void {
    this.stopAutoAdvance();
    this.currentIndex.update((i) => (i - 1 + this.photos.length) % this.photos.length);
  }

  next(): void {
    this.stopAutoAdvance();
    this.currentIndex.update((i) => (i + 1) % this.photos.length);
  }

  goTo(index: number): void {
    this.stopAutoAdvance();
    this.currentIndex.set((index + this.photos.length) % this.photos.length);
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const delta = endX - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) this.next();
      else this.prev();
    }
  }

  private stopAutoAdvance(): void {
    if (this.autoTimer !== null) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
