import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-blessing-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section class="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:py-24">
      <div
        appRevealOnScroll
        class="perf-card relative mx-auto w-[92%] max-w-130 rounded-3xl border border-[#c9a24b]/35 bg-[#fff6e6]/95 px-6 py-14 text-center shadow-[0_8px_30px_rgba(110,18,48,0.08)] sm:px-8 sm:py-16 md:px-10 md:py-20"
      >
        @for (corner of corners; track corner.pos) {
          <svg
            stroke="currentColor"
            fill="currentColor"
            stroke-width="0"
            viewBox="0 0 512 512"
            aria-hidden="true"
            [class]="'absolute h-5 w-5 text-[#c9a24b] opacity-70 sm:h-6 sm:w-6 md:h-7 md:w-7 ' + corner.pos"
            [style.transform]="corner.flip"
          >
            <path
              d="M256 24c-31.466 48-62.932 96-62.932 160 0 56.794 37.144 113.568 45.514 148h34.836c8.37-34.432 45.514-91.206 45.514-148 0-64-31.466-112-62.932-160zM98.637 206c-47.2 0-78.664 32-78.664 80 0 32 22.115 63.526 62.93 64-15.732-16 .002-64 31.468-64 31.89 0 56.58 21.916 69.253 46h33.828c-13.744-47.52-49.108-126-118.813-126zm314.726 0c-69.705 0-105.07 78.48-118.814 126h33.827c12.673-24.084 37.362-46 69.252-46 31.465 0 47.2 48 31.466 64 40.816-.474 62.93-32 62.93-64 0-48-31.464-80-78.663-80zM153.076 350c-38.705 0-54.44 16-54.44 48 0 16 15.734 48 47.2 48 35.4 0 61.948-27 73.01-54h-35.682c-4.657 3.57-11.5 6-21.596 6-15.733 0-31.464-32-8.492-48zm37.694 0c.017.064.03.127.048.19-13.29 2.16-12.694 23.343 1.793 23.79v.02H319.39l-.003-.02c14.486-.447 15.083-21.63 1.792-23.79.017-.063.03-.126.048-.19H190.77zm168.154 0c22.972 16 7.24 48-8.492 48-10.096 0-16.94-2.43-21.596-6h-35.682c11.062 27 37.61 54 73.01 54 31.466 0 47.2-32 47.2-48 0-32-15.735-48-54.44-48zm-118.656 42c-15.733 16-15.734 48-31.467 64l31.468-16c0 16 0 32 15.732 48 15.733-16 15.732-32 15.732-48l31.467 16c-15.734-16-15.735-48-31.468-64h-31.464z"
            />
          </svg>
        }

        <p
          class="mx-auto max-w-88 font-body leading-relaxed tracking-wide text-[#6e1230]"
          style="font-size: clamp(0.95rem, 2.2vw, 1.05rem)"
        >
          With the blessings of our families, we invite you to celebrate with us.
        </p>

        <h2
          class="my-8 font-display font-light italic leading-none text-[#8c1d3a] sm:my-10"
          style="font-size: clamp(2.4rem, 9vw, 3.5rem)"
        >
          Please Join Us
        </h2>

        <div class="mb-8 flex items-center justify-center gap-3 sm:mb-10 sm:gap-4">
          <div class="h-px w-10 bg-linear-to-r from-transparent to-[#c9a24b] sm:w-12"></div>
          <svg
            stroke="currentColor"
            fill="currentColor"
            stroke-width="0"
            viewBox="0 0 512 512"
            aria-hidden="true"
            class="h-4 w-4 text-[#c9a24b] sm:h-5 sm:w-5"
          >
            <path
              d="M277.15 15.205C156.242 16.415 55.302 138.49 97.855 259.738c.236-.898.495-1.78.74-2.672 2.014-44.925 29.754-87.052 72.382-111.033C240.472 96.4 349.52 103.243 482.07 207.91 441.497 139.717 395.89 98.6 331.764 64.86c25.326 1.366 52.64 1.44 83.797 6.826-44.575-40.27-92.906-56.936-138.41-56.48zM125.822 52.412c-137.746 41.46-140.07 297.526-7.592 355.668-26.982-5.33-52.944-14.213-75.92-26.867 70.023 139.78 335.9 106.928 329.42-81.266-17.214 37.204-52.435 67.6-97.572 79.705-35.122 9.42-70.577 6.236-100.363-6.76-98.026-39.283-154.31-188.008-47.97-320.48h-.003zm123.96 91.914c-12.187-.084-24.737 1.472-37.323 4.848-67.128 18.003-107.523 80.338-91.952 138.502 7.036 26.283 24.393 47.58 47.498 61.373 17.175 6.946 35.95 9.88 54.303 8.15 50.952-4.81 95.722-48.554 90.434-100.952-3.738-37.02-35.686-69.512-73.648-65.363-26.23 2.867-49.247 25.63-46.123 52.295 2.097 17.902 17.716 33.58 35.705 31.297h.002c11.602-1.472 21.745-11.662 20.197-23.002-.194-1.424-.618-2.803-1.21-4.096-2.036 2.385-4.785 4.204-8.044 5.077-8.567 2.296-17.376-2.79-19.672-11.357-2.294-8.568 2.79-17.373 11.36-19.668.49-.132.984-.235 1.477-.32l-.002-.01c.044-.007.087-.01.13-.016h.005c17.875-2.566 32.265 11.716 34.47 27.86h-.003c3.123 22.877-15.39 41.404-36.358 44.064-29.462 3.737-53.413-20.335-56.614-47.656-4.464-38.11 26.966-69.14 62.65-73.042 3.085-.337 6.134-.493 9.14-.478 45.104.222 80.722 38.92 85.126 82.54 4.628 45.855-21.593 85.602-59.184 106.435 65.427-18.976 104.47-80.37 89.12-137.714-12.652-47.26-58.668-78.407-111.485-78.77zm79.74 5.326c23.968 16.104 42.048 39.66 49.798 68.612.908 3.39 1.65 6.79 2.243 10.187 26.737 85.357-5.167 199.845-63.8 261.392C379.27 473.715 425.278 417.11 441.6 353.756c12.557 44.178 15.743 89.788 7.02 128.187 93.862-152.582 29.32-296.865-119.097-332.29z"
            />
          </svg>
          <div class="h-px w-10 bg-linear-to-l from-transparent to-[#c9a24b] sm:w-12"></div>
        </div>

        <p
          class="mx-auto max-w-80 font-body leading-relaxed tracking-wider text-[#6e1230]"
          style="font-size: clamp(1.05rem, 2.6vw, 1.2rem)"
        >
          Your presence will make our day even more special. We can’t wait to celebrate with you.
        </p>
      </div>
    </section>
  `,
})
export class BlessingSectionComponent {
  readonly corners = [
    { pos: 'top-4 left-4', flip: '' },
    { pos: 'top-4 right-4', flip: 'scaleX(-1)' },
    { pos: 'bottom-4 left-4', flip: 'scaleY(-1)' },
    { pos: 'bottom-4 right-4', flip: 'scale(-1,-1)' },
  ];
}
