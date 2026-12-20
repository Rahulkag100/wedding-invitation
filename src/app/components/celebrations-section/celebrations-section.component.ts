import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { CELEBRATION_GROUPS, EventIconKind, WEDDING_CONFIG } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-celebrations-section',
  standalone: true,
  imports: [NgTemplateOutlet, RevealOnScrollDirective],
  template: `
    <section class="relative px-4 py-5 sm:px-6 sm:py-6">
      <div appRevealOnScroll class="mx-auto mb-6 max-w-2xl text-center">
      
        <h2
          class="font-display text-gold-heading-strong"
          style="font-size: clamp(2.1rem, 8vw, 3.2rem); font-weight: 700"
        >
          The Wedding Celebrations
        </h2>
      
        <p
          lang="hi"
          class="mt-1.5 text-balance"
          style="
            font-family: var(--font-devanagari, var(--font-display, serif));
            font-size: clamp(0.88rem, 2.2vw, 1rem);
            color: #633a25;
          "
        >
          {{ config.celebrationsIntroLine }}
        </p>
      </div>

      <div class="mx-auto flex max-w-5xl flex-col gap-6">
        @for (group of groups; track group.id) {
          <div class="flex flex-col items-center gap-6">
            <!-- Location Group Banner -->
            @if (group.englishHeading || group.subHeading) {
              <div appRevealOnScroll class="flex flex-col items-center text-center">
                <!-- <div
                  class="inline-flex items-center gap-3 rounded-full border border-[#d5a64a] px-6 py-2 shadow-[0_6px_20px_rgba(107,24,48,0.16)]"
                  style="background: linear-gradient(135deg, #6b1a1d 0%, #8d1f2d 55%, #6b1a1d 100%)"
                >
                  <span class="text-xs text-[#f5cc3a]" aria-hidden="true">✦</span>
                  <h3
                    lang="hi"
                    class="font-bold tracking-wide text-[#fff6e6]"
                    style="
                      font-family: var(--font-devanagari, var(--font-display, serif));
                      font-size: clamp(1.05rem, 3.2vw, 1.35rem);
                    "
                  >
                    {{ group.hindiHeading }}
                  </h3> 
                  <span class="text-xs text-[#f5cc3a]" aria-hidden="true">✦</span>
                </div> -->

                @if (group.englishHeading) {
                  <p
                    class="mt-3 font-cinzel uppercase"
                    style="font-size: 0.8rem; letter-spacing: 0.24em; color: #98600e; font-weight: 700"
                  >
                    {{ group.englishHeading }}
                  </p>
                }

                @if (group.subHeading) {
                  <p
                    lang="hi"
                    class="mt-1 font-medium"
                    style="
                      font-family: var(--font-devanagari, var(--font-display, serif));
                      font-size: 0.95rem;
                      color: #65151d;
                    "
                  >
                    {{ group.subHeading }}
                  </p>
                }
              </div>
            }

            <!-- Cards Grid -->
            <div class="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-2">
              @for (event of group.events; track event.id; let isLast = $last; let count = $count) {
                @if (isFeaturedWide(event.id, isLast, count)) {
                  <!-- Featured Wide Showcase Card (e.g. Ashirwad Samaroh & Svaruchibhoj) -->
                  <article
                    appRevealOnScroll
                    [revealThreshold]="0.06"
                    [revealDelay]="100"
                    class="perf-card rounded-[12px] border border-[#D4BC8B] bg-[#FFFDF7] p-2 shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C59B38] md:col-span-2"
                  >
                    <div
                      class="grid grid-cols-1 items-center gap-6 rounded-[8px] border border-[#E8D9B8] p-4 md:grid-cols-2"
                    >
                      @if (event.photo) {
                        <div
                          class="aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#E8D9B8] md:aspect-[4/3]"
                        >
                          <img
                            [src]="event.photo"
                            [alt]="event.title"
                            loading="lazy"
                            decoding="async"
                            class="block h-full w-full object-cover object-center"
                          />
                        </div>
                      }

                      <div class="flex flex-col items-center gap-4 py-2 text-center">
                        <div
                          class="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B38] bg-[#F7EEDB] text-[#7D5B16]"
                        >
                          <ng-container *ngTemplateOutlet="eventIconTpl; context: { $implicit: event.id }" />
                        </div>

                        <header class="flex flex-col items-center gap-1">
                          @if (event.hindiTitle) {
                            <span
                              lang="hi"
                              class="text-[14px] leading-[22px] text-[#7D5B16]"
                              style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                            >
                              {{ event.hindiTitle }}
                            </span>
                          }
                          <h4
                            class="font-display text-[26px] font-semibold leading-[34px] text-[#6E1B1E] text-balance sm:text-[30px] sm:leading-[38px]"
                          >
                            {{ event.title }}
                          </h4>
                        </header>

                        <div class="flex flex-col items-center gap-1.5">
                          <span
                            class="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
                          >
                            {{ event.day }} · {{ event.date }}
                          </span>

                          <span
                            class="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1 font-body text-[15px] font-semibold tabular-nums leading-[22px] text-[#2D1E18]"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.8"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              class="h-4 w-4 text-[#7D5B16]"
                              aria-hidden="true"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <polyline points="12 7 12 12 15 14" />
                            </svg>
                            {{ event.time }}
                          </span>

                          @if (event.timeNote) {
                            <span
                              lang="hi"
                              class="text-[14px] leading-[22px] text-[#645044]"
                              style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                            >
                              {{ event.timeNote }}
                            </span>
                          }

                          @if (event.description) {
                            <p
                              class="max-w-prose pt-1 font-body text-[14px] italic leading-[22px] text-[#645044] text-pretty"
                            >
                              {{ event.description }}
                            </p>
                          }

                          @if (event.dressCode; as dressCode) {
                            <ng-container
                              *ngTemplateOutlet="dressCodeTpl; context: { $implicit: dressCode }"
                            />
                          }
                        </div>

                        @if (event.venue) {
                          <footer
                            class="flex w-full flex-col items-center gap-1 border-t border-[#E8D9B8] pt-4"
                          >
                            <div
                              class="text-center font-body text-[15px] font-semibold leading-[22px] text-[#6E1B1E] text-balance"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="-mt-0.5 mr-1 inline-block h-4 w-4 shrink-0 align-middle text-[#7D5B16]"
                                aria-hidden="true"
                              >
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>{{ event.venue }}
                            </div>
                            @if (event.hindiVenue) {
                              <span
                                lang="hi"
                                class="text-center text-[14px] leading-[22px] text-[#645044] text-balance"
                                style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                              >
                                {{ event.hindiVenue }}
                              </span>
                            }
                          </footer>
                        }
                      </div>
                    </div>
                  </article>
                } @else if (event.photo) {
                  <!-- Photo Heritage Card (Ujjain Cards 1–4) -->
                  <article
                    appRevealOnScroll
                    [revealThreshold]="0.06"
                    [revealDelay]="($index % 2) * 110"
                    class="perf-card flex h-full flex-col rounded-[12px] border border-[#D4BC8B] bg-[#FFFDF7] p-2 shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C59B38]"
                  >
                    <div
                      class="flex flex-1 flex-col justify-between gap-4 rounded-[8px] border border-[#E8D9B8] p-4 text-center"
                    >
                      <div class="flex flex-col items-center">
                        <div
                          class="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#E8D9B8]"
                        >
                          <img
                            [src]="event.photo"
                            [alt]="event.title"
                            loading="lazy"
                            decoding="async"
                            class="block h-full w-full object-cover object-center"
                          />
                          <div
                            class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FFFDF7]/60 to-transparent"
                            aria-hidden="true"
                          ></div>
                        </div>

                        <div
                          class="relative z-10 -mt-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B38] bg-[#FFFDF7] text-[#7D5B16] shadow-sm"
                        >
                          <ng-container *ngTemplateOutlet="eventIconTpl; context: { $implicit: event.id }" />
                        </div>
                      </div>

                      <header class="flex flex-col items-center gap-1">
                        @if (event.hindiTitle) {
                          <span
                            lang="hi"
                            class="text-[14px] leading-[22px] text-[#7D5B16]"
                            style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                          >
                            {{ event.hindiTitle }}
                          </span>
                        }
                        <h4 class="font-display text-[26px] font-semibold leading-[34px] text-[#6E1B1E] text-balance">
                          {{ event.title }}
                        </h4>
                      </header>

                      <div class="flex flex-col items-center gap-1">
                        <span
                          class="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
                        >
                          {{ event.day }} · {{ event.date }}
                        </span>

                        @if (event.timeLabel) {
                          <span class="font-body text-[14px] italic leading-[22px] text-[#7D5B16]">
                            {{ event.timeLabel }}
                          </span>
                        }

                        <span
                          class="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1 font-body text-[15px] font-semibold tabular-nums leading-[22px] text-[#2D1E18]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="h-4 w-4 text-[#7D5B16]"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <polyline points="12 7 12 12 15 14" />
                          </svg>
                          {{ event.time }}
                        </span>

                        @if (event.description) {
                          <p
                            class="max-w-prose pt-1 font-body text-[14px] italic leading-[22px] text-[#645044] text-pretty"
                          >
                            {{ event.description }}
                          </p>
                        }

                        @if (event.dressCode; as dressCode) {
                          <ng-container
                            *ngTemplateOutlet="dressCodeTpl; context: { $implicit: dressCode }"
                          />
                        }
                      </div>

                      @if (event.venue) {
                        <footer
                          class="-mx-4 -mb-4 flex flex-col items-center gap-1 rounded-b-[7px] border-t border-[#E8D9B8] bg-[#F7EEDB] px-4 py-4"
                        >
                          <div
                            class="text-center font-body text-[15px] font-semibold leading-[22px] text-[#6E1B1E] text-balance"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.8"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              class="-mt-0.5 mr-1 inline-block h-4 w-4 shrink-0 align-middle text-[#7D5B16]"
                              aria-hidden="true"
                            >
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>{{ event.venue }}
                          </div>
                          @if (event.hindiVenue) {
                            <span
                              lang="hi"
                              class="text-center text-[14px] leading-[22px] text-[#645044] text-balance"
                              style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                            >
                              {{ event.hindiVenue }}
                            </span>
                          }
                        </footer>
                      }
                    </div>
                  </article>
                } @else {
                  <!-- Double-Framed Heritage Card with Corner Ornaments (Barwaha Cards) -->
                  <article
                    appRevealOnScroll
                    [revealThreshold]="0.06"
                    [revealDelay]="($index % 2) * 110"
                    class="perf-card flex h-full flex-col rounded-[12px] border border-[#D4BC8B] bg-[#FFFDF7] p-2 shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C59B38]"
                  >
                    <div
                      class="relative flex flex-1 flex-col justify-between gap-4 rounded-[8px] border border-[#E8D9B8] p-6 text-center"
                    >
                      <!-- Corner Ornaments -->
                      <span
                        class="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-[#C59B38]"
                        aria-hidden="true"
                      ></span>
                      <span
                        class="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-[#C59B38]"
                        aria-hidden="true"
                      ></span>
                      <span
                        class="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[#C59B38]"
                        aria-hidden="true"
                      ></span>
                      <span
                        class="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[#C59B38]"
                        aria-hidden="true"
                      ></span>

                      <header class="flex flex-col items-center gap-1">
                        <div
                          class="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4BC8B] bg-[#F7EEDB] text-[#7D5B16]"
                        >
                          <ng-container *ngTemplateOutlet="eventIconTpl; context: { $implicit: event.id }" />
                        </div>

                        @if (event.hindiTitle) {
                          <span
                            lang="hi"
                            class="mt-1 text-[14px] leading-[22px] text-[#7D5B16]"
                            style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                          >
                            {{ event.hindiTitle }}
                          </span>
                        }

                        <h4 class="font-display text-[26px] font-semibold leading-[34px] text-[#6E1B1E] text-balance">
                          {{ event.title }}
                        </h4>

                        <div class="my-1 h-px w-12 bg-[#C59B38]" aria-hidden="true"></div>
                      </header>

                      <div class="flex flex-col items-center gap-2">
                        <span
                          class="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
                        >
                          {{ event.day }} · {{ event.date }}
                        </span>

                        <span
                          class="inline-flex items-center gap-1.5 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1 font-body text-[15px] font-semibold tabular-nums leading-[22px] text-[#2D1E18]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="h-4 w-4 text-[#7D5B16]"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <polyline points="12 7 12 12 15 14" />
                          </svg>
                          {{ event.time }}
                        </span>

                        @if (event.description) {
                          <p class="max-w-prose font-body text-[14px] italic leading-[22px] text-[#645044] text-pretty">
                            {{ event.description }}
                          </p>
                        }
                      </div>

                      @if (event.venue) {
                        <footer
                          class="-mx-6 -mb-6 flex flex-col items-center gap-1 rounded-b-[7px] border-t border-[#E8D9B8] bg-[#F7EEDB] px-6 py-4"
                        >
                          <div
                            class="text-center font-body text-[15px] font-semibold leading-[22px] text-[#6E1B1E] text-balance"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.8"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              class="-mt-0.5 mr-1 inline-block h-4 w-4 shrink-0 align-middle text-[#7D5B16]"
                              aria-hidden="true"
                            >
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>{{ event.venue }}
                          </div>
                          @if (event.hindiVenue) {
                            <span
                              lang="hi"
                              class="text-center text-[14px] leading-[22px] text-[#645044] text-balance"
                              style="font-family: var(--font-devanagari, var(--font-body, sans-serif))"
                            >
                              {{ event.hindiVenue }}
                            </span>
                          }
                        </footer>
                      }
                    </div>
                  </article>
                }
              }
            </div>
          </div>
        }

        <p
          appRevealOnScroll
          lang="hi"
          class="mx-auto max-w-xl text-center font-semibold text-balance"
          style="
            font-family: var(--font-devanagari, var(--font-display, serif));
            font-size: clamp(1rem, 2.8vw, 1.25rem);
            color: #65151d;
          "
        >
          {{ config.celebrationsClosingLine }}
        </p>
      </div>
    </section>

    <!-- Shared Crisp SVG Icon Template -->
    <ng-template #eventIconTpl let-kind>
      @switch (kind) {
        @case ('ganesh') {
          <svg class="w-7 h-7" viewBox="0 0 48 54" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <!-- Crown (Mukut) -->
            <path d="M18 11c3.5-2.5 8.5-2.5 12 0"></path>
            <path d="M20 8c2.5-1.8 5.5-1.8 8 0"></path>
            <path d="M21.5 5.2c1.5-1 3.5-1 5 0"></path>
            <path d="M24 9c.9 1.2.9 2.2 0 3-.9-.8-.9-1.8 0-3z" fill="currentColor" stroke="none"></path>
            <!-- Forehead, Tilak & Eyes -->
            <path d="M17.5 17c1.8-2.5 4.2-3 6.5-1.8 2.3-1.2 4.7-.7 6.5 1.8"></path>
            <path d="M22.5 14.8c1 .9 2 .9 3 0"></path>
            <path d="M19 19.5c1.2-.6 2.3-.5 3.2.2"></path>
            <path d="M29 19.5c-1.2-.6-2.3-.5-3.2.2"></path>
            <circle cx="24" cy="21.5" r="0.8" fill="currentColor" stroke="none"></circle>
            <!-- Ears -->
            <path d="M17.5 15.5C13 12 9 15 10 19.5c-1.5 1.2-1.5 2.5 0 3.5-1 3 1.5 6 5.5 5.5"></path>
            <path d="M30.5 15.5C35 12 39 15 38 19.5c1.5 1.2 1.5 2.5 0 3.5 1 3-1.5 6-5.5 5.5"></path>
            <!-- Trunk -->
            <path d="M22.2 23.5c-.2 5 1 9 4.5 10.5 3 1.2 6.5-.2 6.8-3 .2-2-1.5-3.5-3.2-3-1.4.4-1.8 1.8-.8 2.8"></path>
            <path d="M19.5 22c-.4 5.5.8 10 4.5 12.5"></path>
            <!-- Blessing Hand & Diya Flame -->
            <path d="M11 29c-1.5 2.5-1 5 1 5.5 1.5.4 2.5-1 2.2-2.5"></path>
            <path d="M34.5 29c1.5 1.5 3.5 1.5 5 0"></path>
            <path d="M37 22.5c1.2 2 1.2 3.8 0 4.8-1.2-1-1.2-2.8 0-4.8z" fill="currentColor" stroke="none"></path>
            <!-- Seated Base & Garland -->
            <path d="M15 35.5c-5.5-1-8.5 3-6.5 8 1.8 4.5 7 6.5 12 7"></path>
            <path d="M33 35.5c5.5-1 8.5 3 6.5 8-2 5-9.5 7.5-15.5 9.5"></path>
            <path d="M16.5 38.5c4.5 2.5 10.5 2.5 15 0"></path>
            <circle cx="24" cy="41.5" r="1.4"></circle>
          </svg>
        }
        @case ('sakdi') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
            <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
            <path d="M19 6.5a2.5 2.5 0 0 0-4.4-1.6L14 5.5l-.6-.6A2.5 2.5 0 0 0 9 6.5c0 2.2 5 5.5 5 5.5s5-3.3 5-5.5Z" />
          </svg>
        }
        @case ('mehndi') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M12 10c.5-3.5 2.5-6 6-6 0 3.5-2.5 5.5-6 6Z" />
            <path d="M12 10c-.5-3.5-2.5-6-6-6 0 3.5 2.5 5.5 6 6Z" />
            <path d="M12 3c2 2.5 2 5 0 7-2-2-2-4.5 0-7Z" />
            <path d="M12 10c2.5 1 4.5 3.5 4.5 6.5-3 0-4.5-2-4.5-6.5Z" />
            <path d="M12 10c-2.5 1-4.5 3.5-4.5 6.5 3 0 4.5-2 4.5-6.5Z" />
            <path d="M4 20c3-1.5 13-1.5 16 0" />
          </svg>
        }
        @case ('chaak') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M5.8 11.3 2 22l10.7-3.79" />
            <path d="M4 3h.01" />
            <path d="M22 8h.01" />
            <path d="M15 2h.01" />
            <path d="M22 20h.01" />
            <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
            <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11-.11.7-.72 1.22-1.43 1.22H17" />
            <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98-.7.11-1.22.72-1.22 1.43V7" />
          </svg>
        }
        @case ('haldi') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        }
        @case ('sangeet') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        }
        @case ('baarat') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M3 21h18" />
            <path d="M5 21V9l7-5 7 5v12" />
            <path d="M9 21v-6a3 3 0 0 1 6 0v6" />
            <path d="M12 4V2" />
          </svg>
        }
        @case ('wedding') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
          </svg>
        }
        @case ('feast') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
            <path d="M12 10c.5-3.5 2.5-6 6-6 0 3.5-2.5 5.5-6 6Z" />
            <path d="M12 10c-.5-3.5-2.5-6-6-6 0 3.5 2.5 5.5 6 6Z" />
            <path d="M12 3c2 2.5 2 5 0 7-2-2-2-4.5 0-7Z" />
            <path d="M12 10c2.5 1 4.5 3.5 4.5 6.5-3 0-4.5-2-4.5-6.5Z" />
            <path d="M12 10c-2.5 1-4.5 3.5-4.5 6.5 3 0 4.5-2 4.5-6.5Z" />
            <path d="M4 20c3-1.5 13-1.5 16 0" />
          </svg>
        }
      }
    </ng-template>

    <ng-template #dressCodeTpl let-dressCode>
      <div
        class="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#E8D9B8] bg-[#F7EEDB] px-4 py-1"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" class="shrink-0" aria-hidden="true">
          <circle
            cx="5"
            cy="5"
            r="4.5"
            [attr.fill]="dressCode.swatchFill"
            [attr.stroke]="dressCode.swatchStroke"
            stroke-width="0.8"
          />
        </svg>
        <span
          class="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.8px] text-[#7D5B16]"
        >
          Dress Code: {{ dressCode.label }}
        </span>
      </div>
    </ng-template>
  `,
})
export class CelebrationsSectionComponent {
  readonly groups = CELEBRATION_GROUPS;
  readonly config = WEDDING_CONFIG;

  isFeaturedWide(id: EventIconKind, isLast: boolean, count: number): boolean {
    return id === 'feast' || (count % 2 === 1 && isLast);
  }
}
