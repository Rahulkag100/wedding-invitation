import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-rsvp-compliments-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      class="relative flex flex-col items-center gap-6 overflow-hidden px-4 py-5 sm:px-6 sm:py-6"
    >
      <!-- Section Pill Header -->
      <div appRevealOnScroll class="flex flex-col items-center gap-1 text-center">
        <div
          class="inline-flex items-center justify-center gap-2 rounded-full border border-[#C59B38] bg-[#6E1B1E] px-8 py-2 text-[#FFFDF7] shadow-sm"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            class="h-4 w-4 shrink-0 text-[#C59B38]"
            aria-hidden="true"
          >
            <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z" />
          </svg>
          <h2
            id="rsvp-heading"
            lang="hi"
            class="font-body text-[16px] font-semibold leading-[24px] tracking-[0.15px] text-[#FFFDF7]"
            style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
          >
            ॥ सादर आमंत्रण ॥
          </h2>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            class="h-4 w-4 shrink-0 text-[#C59B38]"
            aria-hidden="true"
          >
            <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z" />
          </svg>
        </div>
      </div>

      <!-- Main Card -->
      <div
        appRevealOnScroll
        [revealDelay]="110"
        class="perf-card relative mx-auto w-full max-w-2xl overflow-hidden rounded-[16px] border border-[#D4BC8B] bg-[#FFFDF7] p-8 shadow-sm md:p-12"
      >
        <!-- Subtle Mandala Watermark inside Card -->
        <svg
          class="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 text-[#C59B38]/15"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="90" stroke="currentColor" stroke-width="0.8" />
          <circle cx="100" cy="100" r="68" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3" />
          <circle cx="100" cy="100" r="44" stroke="currentColor" stroke-width="0.8" />
          <path
            d="M100 10v180M10 100h180M36 36l128 128M164 36L36 164"
            stroke="currentColor"
            stroke-width="0.6"
          />
        </svg>

        <!-- 4 Gold Fleur-de-Lis Corner Ornaments -->
        @for (corner of cornerClasses; track corner) {
          <svg
            [class]="'pointer-events-none absolute h-6 w-6 text-[#C59B38] ' + corner"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 2c1.2 2.4 2 4.6 1.2 7.2-.3 1-.7 1.8-1.2 2.5-.5-.7-.9-1.5-1.2-2.5C10 6.6 10.8 4.4 12 2zm-5.5 7.5c1.8.2 3.2 1.4 3.8 3.2H6.5c-1.5 0-2.5-1-2.5-2.2 0-.6.3-1.1.8-1.3.5-.2 1.1 0 1.7.3zm11 0c.6-.3 1.2-.5 1.7-.3.5.2.8.7.8 1.3 0 1.2-1 2.2-2.5 2.2h-3.8c.6-1.8 2-3 3.8-3.2zM7.5 14h9v1.5h-9V14zm4.5 2.5c1.1 1.4 1.6 3.1 1.2 5-.4-.6-.8-1-1.2-1-.4 0-.8.4-1.2 1-.4-1.9.1-3.6 1.2-5z"
            />
          </svg>
        }

        <!-- Centered Card Content -->
        <div class="relative z-10 flex flex-col items-center gap-6 px-4 py-4 text-center">
          <!-- Custom ह P Watercolor Monogram Logo -->
          <div
            class="h-36 w-36 overflow-hidden rounded-full border border-[#C59B38] bg-[#FFFDF7] shadow-sm"
          >
            <img
              src="/images/logo.jpg"
              alt="Harsh and Pragya watercolor wedding monogram logo combining Devanagari ह and P"
              class="h-full w-full object-cover"
            />
          </div>

          <!-- Best Compliments -->
          <div class="flex flex-col items-center gap-1">
            <span
              class="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
            >
              BEST COMPLIMENTS
            </span>
            <p class="font-body text-[15px] font-normal leading-[24px] tracking-[0.1px] text-[#6E1B1E] text-balance">
              Gupta Family, Barwaha
            </p>
          </div>

          <!-- Italic Serif Centerpiece -->
          <h3
            class="font-display italic font-semibold tracking-[-0.5px] text-[#6E1B1E] text-balance"
            style="font-size: clamp(2.25rem, 6vw, 3rem); line-height: 1.15"
          >
            Please Join Us
          </h3>

          <!-- Gold Rosette Divider -->
          <div class="flex w-full max-w-xs items-center justify-center gap-4" aria-hidden="true">
            <span class="h-px flex-1 bg-[#C59B38]/60"></span>
            <svg class="h-5 w-5 text-[#C59B38]" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2c1.4 2.2 2.3 3.9 1.6 5.6 1.8-.6 3.5.3 4.4 2.2-1.9.7-3.6.5-4.7-.5.8 1.5.7 3.4-.5 5-.6-1.8-.6-3.5.1-4.8-1.5 1-3.4 1.1-5 .1 1.7-1 3.3-1.1 4.7-.5-.9-1.6-.6-3.5.4-5.1z"
                transform="translate(0 3)"
              />
              <circle cx="12" cy="12" r="2.2" />
            </svg>
            <span class="h-px flex-1 bg-[#C59B38]/60"></span>
          </div>

          <!-- Invitation Message & With Love -->
          <div class="flex max-w-md flex-col items-center gap-2">
            <p class="font-body text-[15px] font-normal leading-[24px] tracking-[0.1px] text-[#6E1B1E] text-pretty">
              Your presence will make our day even more special. We can't wait to celebrate with you.
            </p>
            <div class="flex flex-col items-center gap-1 pt-1">
              <span class="font-body text-[14px] italic leading-[22px] tracking-[0.15px] text-[#7D5B16]">
                With Love
              </span>
              <p class="font-display text-[26px] font-semibold italic leading-[34px] text-[#6E1B1E] text-balance">
                Harsh &amp; Pragya
              </p>
            </div>
          </div>

          <!-- Wedding Hashtag -->
          <div
            class="mt-1 inline-flex items-center justify-center gap-1 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-6 py-1"
          >
            <span class="font-body text-[16px] font-semibold leading-[24px] tracking-[0.15px] text-[#6E1B1E]">
              #PraHarsh
            </span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class RsvpComplimentsSectionComponent {
  readonly cornerClasses = [
    'top-5 left-5',
    'top-5 right-5',
    'bottom-5 left-5 rotate-180',
    'bottom-5 right-5 rotate-180',
  ];
}
