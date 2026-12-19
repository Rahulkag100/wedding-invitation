import { Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-ganesha-mantra',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      class="relative flex w-full items-center justify-center overflow-hidden"
      style="
        background: radial-gradient(
          ellipse at center,
          var(--color-gold-glow-06) 0%,
          var(--color-rose-wash) 45%,
          transparent 70%
        );
        padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1.25rem, 6vw, 3rem);
      "
    >
      <div
        class="absolute left-1/2 top-0 -translate-x-1/2"
        style="
          width: clamp(60px, 20vw, 120px);
          height: 1px;
          background: linear-gradient(to right, transparent, var(--color-gold-line), transparent);
        "
      ></div>

      <div
        appRevealOnScroll
        class="flex w-full flex-col items-center gap-5 text-center"
        style="max-width: 680px"
      >
        <span
          style="
            font-size: clamp(1.6rem, 4vw, 2.2rem);
            color: var(--color-gold-dim);
            filter: drop-shadow(0 0 6px var(--color-gold-glow-25));
            line-height: 1;
          "
        >
          ॐ
        </span>

        <div class="flex flex-col items-center gap-2">
          @for (line of config.mantraLines; track line) {
            <p
              lang="sa"
              style="
                font-family: var(--font-devanagari, var(--font-display, serif));
                font-size: clamp(1.15rem, 2.8vw, 1.5rem);
                color: var(--color-gold-dark);
                font-style: normal;
                letter-spacing: 0.02em;
                line-height: 1.9;
              "
            >
              {{ line }}
            </p>
          }
        </div>

        <span
          lang="sa"
          style="
            font-family: var(--font-devanagari, var(--font-display, serif));
            font-size: clamp(0.8rem, 1.8vw, 0.95rem);
            color: var(--color-gold-ink);
            letter-spacing: 0.12em;
            opacity: 0.9;
          "
        >
          {{ config.mantraAttribution }}
        </span>
      </div>
    </section>
  `,
})
export class GaneshaMantraComponent {
  readonly config = WEDDING_CONFIG;
}
