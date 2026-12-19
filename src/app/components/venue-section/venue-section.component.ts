import { Component } from '@angular/core';
import { VENUE_INFO } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-venue-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section class="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: radial-gradient(
            ellipse 65% 45% at 50% 30%,
            var(--color-ambient-glow) 0%,
            var(--color-ambient-glow-soft) 40%,
            transparent 72%
          );
        "
      ></div>

      <div class="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <!-- Section Header -->
        <div appRevealOnScroll class="mb-8 flex flex-col items-center text-center sm:mb-10">
          <p
            class="mb-3 font-cinzel uppercase tracking-[0.45em] sm:tracking-[0.6em]"
            style="font-size: clamp(0.7rem, 1.8vw, 0.85rem); color: var(--color-gold-deep)"
          >
            {{ venue.tagline }}
          </p>
          <h2
            class="font-display text-rose-gold-heading"
            style="font-size: clamp(2.6rem, 8vw, 4.75rem); line-height: 0.95; letter-spacing: -0.02em"
          >
            {{ venue.title }}
          </h2>
          <div class="mt-5 flex items-center gap-4">
            <span
              class="block h-px w-14 sm:w-16"
              style="background: linear-gradient(to right, transparent, var(--color-gold-line-md), transparent)"
            ></span>
            <span style="display: block; width: 18px; height: 2px; background: var(--color-gold-line)"></span>
            <span
              class="block h-px w-14 sm:w-16"
              style="background: linear-gradient(to right, transparent, var(--color-gold-line-md), transparent)"
            ></span>
          </div>
        </div>

        <!-- Illustrated Venue Map Image (Responsive for Mobile & Laptop) -->
        <a
          appRevealOnScroll
          [revealDelay]="110"
          [href]="venue.directionsUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Mansa Club location in Google Maps"
          class="perf-card group relative block w-full overflow-hidden rounded-lg border border-[#c9a24b]/45 bg-[#2a1b12] shadow-[0_14px_40px_rgba(107,24,48,0.2)] transition-shadow duration-500 hover:shadow-[0_18px_50px_rgba(107,24,48,0.28)]"
        >
          <img
            [src]="venue.mapImage"
            [alt]="venue.mapImageAlt"
            loading="lazy"
            decoding="async"
            class="block h-auto w-full select-none object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />

          <span
            aria-hidden="true"
            class="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t sm:left-3.5 sm:top-3.5 sm:h-4 sm:w-4"
            style="border-color: rgba(240, 200, 110, 0.75)"
          ></span>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t sm:right-3.5 sm:top-3.5 sm:h-4 sm:w-4"
            style="border-color: rgba(240, 200, 110, 0.75)"
          ></span>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l sm:bottom-3.5 sm:left-3.5 sm:h-4 sm:w-4"
            style="border-color: rgba(240, 200, 110, 0.75)"
          ></span>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r sm:bottom-3.5 sm:right-3.5 sm:h-4 sm:w-4"
            style="border-color: rgba(240, 200, 110, 0.75)"
          ></span>
        </a>

        <!-- Get Directions Button -->
        <div appRevealOnScroll [revealDelay]="180" class="mt-7 flex w-full justify-center sm:mt-9">
          <a
            [href]="venue.directionsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative inline-flex w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-sm border border-[#c9a24b]/65 bg-vn-ivory/90 px-8 py-3.5 text-center shadow-[0_6px_20px_rgba(122,74,28,0.1)] transition-all duration-300 hover:border-[#9b762f] hover:bg-vn-ivory active:scale-97 sm:w-auto sm:max-w-none sm:px-12 sm:py-4"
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
            <span
              class="relative font-cinzel font-semibold uppercase tracking-[0.28em] sm:tracking-[0.35em]"
              style="font-size: clamp(0.74rem, 2.2vw, 0.84rem); color: var(--color-gold-ink)"
            >
              Get Directions
            </span>
          </a>
        </div>
      </div>

      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style="background: linear-gradient(to right, transparent, var(--color-gold-glow-35), transparent)"
      ></div>
    </section>
  `,
})
export class VenueSectionComponent {
  readonly venue = VENUE_INFO;
}
