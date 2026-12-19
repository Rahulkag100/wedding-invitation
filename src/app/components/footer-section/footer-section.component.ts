import { Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-footer-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <footer class="relative overflow-hidden px-6 py-14 sm:py-16">
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-px"
        style="background: linear-gradient(to right, transparent, var(--color-gold-glow-35), transparent)"
      ></div>
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: radial-gradient(
            ellipse 70% 55% at 50% 100%,
            var(--color-ambient-glow-soft) 0%,
            transparent 70%
          );
        "
      ></div>

      <div
        appRevealOnScroll
        class="relative z-10 flex flex-col items-center text-center"
      >
        <h2
          class="font-display text-balance"
          style="
            color: var(--color-cream);
            font-size: clamp(2.4rem, 9vw, 5rem);
            line-height: 1;
            letter-spacing: -0.02em;
            font-weight: 500;
          "
        >
          {{ config.groomFirst
          }}<span class="mx-3 font-display italic" style="font-size: 0.55em; color: var(--color-rose-deep)">
            &amp; </span
          >{{ config.brideFirst }}
        </h2>

        <div class="mt-7 flex flex-col items-center gap-2">
          <p
            class="font-display"
            style="font-size: clamp(1.5rem, 5.5vw, 2.2rem); font-weight: 600; color: var(--color-rose-deep)"
          >
            {{ config.hashtag }}
          </p>
        </div>

        <div class="my-6 flex items-center gap-4">
          <span
            class="block shrink-0"
            style="height: 1.5px; width: 56px; background: linear-gradient(to right, transparent, var(--color-gold-dim))"
          ></span>
          <span style="display: block; width: 14px; height: 2px; background: var(--color-gold-dim)"></span>
          <span
            class="block shrink-0"
            style="height: 1.5px; width: 56px; background: linear-gradient(to left, transparent, var(--color-gold-dim))"
          ></span>
        </div>

        <p
          lang="sa"
          style="
            font-family: var(--font-devanagari, var(--font-display, serif));
            color: var(--color-gold-dark);
            font-size: clamp(1.3rem, 4vw, 1.7rem);
            font-weight: 600;
            font-style: normal;
          "
        >
          {{ config.footerBlessing }}
        </p>

        <div
          class="mt-10 flex w-full max-w-sm flex-col items-center gap-2"
          style="border-top: 1px solid var(--color-gold-border-md); padding-top: 18px"
        >
          <span class="font-body uppercase" style="font-size: 0.75rem; letter-spacing: 0.2em; color: var(--color-muted)">
            crafted with love by
            <a
              [href]="config.credits.brandUrl"
              target="_blank"
              rel="noopener noreferrer"
              style="color: var(--color-gold-dark); font-weight: 700"
            >
              {{ config.credits.brand }}
            </a>
          </span>

          <div class="flex flex-wrap items-center justify-center gap-x-3">
            <a
              [href]="config.credits.phoneHref"
              class="py-1.5 font-body transition-opacity hover:opacity-70"
              style="color: var(--color-gold-dark); font-size: 0.9rem; font-weight: 600"
            >
              {{ config.credits.phoneDisplay }}
            </a>
            <span style="color: var(--color-gold-dim)">·</span>
            <a
              [href]="config.credits.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-1.5 py-1.5 transition-opacity hover:opacity-70"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-gold-dark)"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="var(--color-gold-dark)" />
              </svg>
              <span
                class="font-body uppercase"
                style="font-size: 0.78rem; letter-spacing: 0.12em; color: var(--color-gold-dark); font-weight: 600"
              >
                &#64;{{ config.credits.instagramHandle }}
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterSectionComponent {
  readonly config = WEDDING_CONFIG;
}
