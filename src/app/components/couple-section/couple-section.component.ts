import { Component } from '@angular/core';
import { BRIDE_DETAILS, GROOM_DETAILS } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-couple-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      aria-labelledby="couple-intro-heading"
      class="relative mx-auto w-full max-w-5xl px-6 py-10 md:px-8 md:py-14"
    >
      <h2 id="couple-intro-heading" class="sr-only">
        {{ groom.name }} and {{ bride.name }}
      </h2>

      <article
        appRevealOnScroll
        [revealThreshold]="0.06"
        class="perf-card rounded-[12px] border border-[#D4BC8B] bg-[#FFFDF7] p-2 shadow-sm"
      >
        <div
          class="relative flex flex-col overflow-hidden rounded-[8px] border border-[#E8D9B8]"
        >
          <!-- Top Corner Filigree Ornaments -->
          <span
            aria-hidden="true"
            class="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-[#C59B38]"
          ></span>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute top-2 right-2 z-10 h-3 w-3 border-t border-r border-[#C59B38]"
          ></span>

          <!-- Couple Details Grid -->
          <div
            class="grid grid-cols-1 items-center gap-6 px-6 pt-8 pb-6 text-center md:grid-cols-12 md:px-8"
          >
            <!-- Groom Column -->
            <div class="flex flex-col items-center gap-1 md:col-span-5">
              <span
                class="font-body text-[12px] leading-[16px] font-semibold tracking-[1.8px] text-[#7D5B16] uppercase"
              >
                {{ groom.label }}
              </span>
              <h3
                class="font-display text-[30px] leading-[38px] font-semibold tracking-[-0.25px] text-[#6E1B1E] text-balance"
              >
                {{ groom.name }}
              </h3>
              <p class="font-body text-[14px] leading-[22px] tracking-[0.15px] text-[#645044]">
                <span class="italic">S/O</span>
                {{ groom.motherName }} &amp; {{ groom.fatherName }}
              </p>
              @if (groom.niwas) {
                <span
                  class="mt-1 inline-flex items-center gap-1 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1 font-body text-[12px] leading-[16px] font-semibold tracking-[1.8px] text-[#6E1B1E] uppercase"
                >
                  <svg
                    class="h-3.5 w-3.5 shrink-0 text-[#7D5B16]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {{ groom.niwas }}
                </span>
              }
            </div>

            <!-- Ornamental Ampersand Medallion -->
            <div class="flex items-center justify-center md:col-span-2">
              <div class="flex w-full items-center justify-center gap-2 md:flex-col">
                <span
                  aria-hidden="true"
                  class="h-px w-12 bg-[#D4BC8B] md:h-8 md:w-px"
                ></span>
                <span
                  class="flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B38] bg-[#F7EEDB] font-display text-[26px] leading-[34px] font-semibold text-[#6E1B1E] shadow-sm select-none"
                >
                  &amp;
                </span>
                <span
                  aria-hidden="true"
                  class="h-px w-12 bg-[#D4BC8B] md:h-8 md:w-px"
                ></span>
              </div>
            </div>

            <!-- Bride Column -->
            <div class="flex flex-col items-center gap-1 md:col-span-5">
              <span
                class="font-body text-[12px] leading-[16px] font-semibold tracking-[1.8px] text-[#7D5B16] uppercase"
              >
                {{ bride.label }}
              </span>
              <h3
                class="font-display text-[30px] leading-[38px] font-semibold tracking-[-0.25px] text-[#6E1B1E] text-balance"
              >
                {{ bride.name }}
              </h3>
              <p class="font-body text-[14px] leading-[22px] tracking-[0.15px] text-[#645044]">
                <span class="italic">D/O</span>
                {{ bride.motherName }} &amp; {{ bride.fatherName }}
              </p>
              @if (bride.niwas) {
                <span
                  class="mt-1 inline-flex items-center gap-1 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1 font-body text-[12px] leading-[16px] font-semibold tracking-[1.8px] text-[#6E1B1E] uppercase"
                >
                  <svg
                    class="h-3.5 w-3.5 shrink-0 text-[#7D5B16]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {{ bride.niwas }}
                </span>
              }
            </div>
          </div>

          <!-- Sanskrit Blessing Divider -->
          <div class="flex items-center justify-center gap-2 px-4 pb-4 sm:gap-4 sm:px-8">
            <span aria-hidden="true" class="h-px w-6 shrink-0 bg-[#D4BC8B] sm:w-16"></span>
            <svg
              class="h-3.5 w-3.5 shrink-0 text-[#C59B38] sm:h-4 sm:w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z"
              />
            </svg>
            <p
              class="font-body text-[13.5px] leading-[22px] tracking-[0.1px] whitespace-nowrap text-[#7D5B16] italic sm:text-[15px] sm:leading-[24px]"
            >
              सर्वे भवन्तु सुखिनः
            </p>
            <svg
              class="h-3.5 w-3.5 shrink-0 text-[#C59B38] sm:h-4 sm:w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z"
              />
            </svg>
            <span aria-hidden="true" class="h-px w-6 shrink-0 bg-[#D4BC8B] sm:w-16"></span>
          </div>

          <!-- Preserved Foot & Clasped Hands Photography with Soft Top Blend -->
          <div class="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
            <img
              src="/images/foot.png"
              alt="Couple's feet in traditional wedding attire with flower petals and clasped hands"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover object-[50%_78%]"
            />
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFFDF7] via-[#FFFDF7]/60 to-transparent"
            ></div>
            <span
              aria-hidden="true"
              class="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-[#C59B38]"
            ></span>
            <span
              aria-hidden="true"
              class="pointer-events-none absolute right-2 bottom-2 z-10 h-3 w-3 border-b border-r border-[#C59B38]"
            ></span>
          </div>
        </div>
      </article>
    </section>
  `,
})
export class CoupleSectionComponent {
  readonly groom = GROOM_DETAILS;
  readonly bride = BRIDE_DETAILS;
}
