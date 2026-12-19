import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WEDDING_CONFIG } from '../../data/wedding.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-rsvp-section',
  standalone: true,
  imports: [FormsModule, RevealOnScrollDirective],
  template: `
    <section class="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: radial-gradient(
            ellipse 90% 60% at 50% 40%,
            var(--color-ambient-glow) 0%,
            var(--color-ambient-glow-soft) 42%,
            transparent 75%
          );
        "
      ></div>

      <div class="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <div appRevealOnScroll class="flex flex-col items-center">
          <div class="mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            stroke-width="0"
            viewBox="0 0 512 512"
            class="text-[clamp(1.4rem,3vw,1.8rem)] text-rose-accent drop-shadow-[0_0_6px_var(--color-gold-glow-40)]"
            height="1em"
            width="1em"
            aria-hidden="true"
          >
            <path
              d="M152.313 19.438C138.075 73.11 172.984 126.662 178.25 180.25c-28.744-16.01-71.286-25.18-88.656-43.656 9.36 29.558 51.055 44.096 77.094 66.312-57.236 1.556-101.637 65.75-148.125 79 54.52 31.628 111.427.296 167.437 23.875-27.654 34.76-47.284 67.888-57.97 107.283C148.787 384.2 174.07 351.39 198.72 326c-11.686 54.742 1.313 109.477 28.155 164.22 13.028-52.977 67.36-98.796 75.03-157.533 22.665 36.313 53.4 62.266 83.158 103.938-14.644-51.287-47.12-87.914-64.22-123.625 52.358 5.59 115.075 28.68 168.5 43.47-29.835-58.79-64.534-103.922-107.78-125.158 33.01.717 70.858 5.604 103.312 10.907-33.377-19.14-68.513-28.226-110-33.032 49.013-47.885 68.943-95.774 68.406-143.657-48.033 32.51-96.09 58.57-144.124 74.75 17.206-28.64 40.82-59.57 62-85.468-35.326 20.535-61.807 48.477-88.22 85.094-23.716-46.89-79.993-64.068-120.623-120.47zm35.625 72.937c8.325 26.55 49.006 61.23 63.718 91.625-7.935 2.196-15.188 5.65-21.437 10.063-9.67-33.43-46.513-71.114-42.282-101.688zm213.28 31.906c-20.144 34.656-47.403 60.806-83 86.72-2.394-7.408-7.083-13.755-13.124-18.563 31.454-17.384 66.972-44.313 96.125-68.156zm-129.812 75.814c6.66.108 12.638 1.57 17.375 3.97 7.22 3.653 11.376 8.906 12.345 15.436.97 6.53-1.55 13.663-7.53 20.188-5.983 6.524-15.326 12.01-26.283 14.218-10.956 2.208-21.094.686-28.312-2.97-7.218-3.653-11.374-8.906-12.344-15.436-.97-6.53 1.55-13.694 7.53-20.22 5.983-6.524 15.328-11.98 26.283-14.186 2.738-.552 5.424-.86 8.03-.97.977-.04 1.955-.046 2.906-.03zm-63.562 30.562c-.138 2.495-.034 5.02.344 7.563.983 6.622 3.748 12.55 7.718 17.56-36.236-7.654-91.958 24.29-125.062 10.157 34.23-.804 77.367-27.78 117-35.28zm107.5 10.25c43.444 16.685 78.393 35.883 108.406 65.72-39.556-17.844-87.918-37.4-126.563-45.47 3.768-2.62 7.204-5.558 10.188-8.812 3.177-3.465 5.884-7.328 7.97-11.438zM274.156 271.5l.22.03c-19.568 32.856-17.574 83.757-44.313 131.845 8.36-50.135 3.05-88.19 17.593-130.438 7.4 1.1 15.3.903 23.344-.718 1.07-.217 2.108-.46 3.156-.72z"
            />
          </svg>
        </div>

        <p
          class="mb-5 font-cinzel text-[clamp(0.72rem,1.8vw,0.85rem)] font-semibold uppercase tracking-[0.6em] text-gold-dark"
        >
          Kindly Respond
        </p>

        <h2
          class="font-display text-rose-gold-heading text-[clamp(3.5rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.03em]"
        >
          RSVP
        </h2>

        <div class="my-7 flex items-center gap-4">
          <span
            class="block h-px w-16"
            style="background: linear-gradient(to right, transparent, var(--color-gold-line-md), transparent)"
          ></span>
          <span class="block h-0.5 w-4.5 bg-gold-line"></span>
          <span
            class="block h-px w-16"
            style="background: linear-gradient(to right, transparent, var(--color-gold-line-md), transparent)"
          ></span>
        </div>

        <p
          class="mb-10 max-w-[44ch] font-body text-[clamp(0.97rem,2.1vw,1.05rem)] font-light leading-relaxed tracking-wide text-cream-82"
        >
          Your presence would make our celebration complete. Please let us know if you can join us.
        </p>
        </div>

        <div
          appRevealOnScroll
          [revealDelay]="140"
          class="perf-card w-full rounded-xs border border-gold-border-md bg-[#fff6ee]/95 px-5 py-8 shadow-[0_0_22px_var(--color-gold-glow-16),0_0_2px_var(--color-gold-glow-25)] sm:px-9 sm:py-10"
        >
          @if (step() === 'form') {
            <div class="flex flex-col gap-7 text-left">
              <div class="flex flex-col gap-3">
                <span class="font-cinzel text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-gold-dark">
                  Will you join us?
                </span>
                <div role="radiogroup" aria-label="RSVP response" class="grid grid-cols-2 gap-3">
                  <!-- Joyfully Accept -->
                  <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="attending() === true"
                    (click)="attending.set(true)"
                    class="flex min-h-34 flex-col items-center justify-center gap-2.5 rounded-xs border px-3 py-5 text-center transition-all duration-300 active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-light"
                    [class]="
                      attending() === true
                        ? 'border-rose-deep bg-rose-deep text-ivory-light shadow-[0_8px_24px_var(--color-gold-glow-35)]'
                        : 'border-gold-border-md bg-surface-md text-cream hover:border-gold-high hover:bg-surface-hover'
                    "
                  >
                    <span
                      class="flex h-9 w-9 items-center justify-center rounded-full border text-[13px] transition-colors duration-300"
                      [class]="
                        attending() === true
                          ? 'border-ivory-light bg-ivory-light text-rose-deep'
                          : 'border-gold-border-md text-gold-dark'
                      "
                    >
                      <svg viewBox="0 0 448 512" fill="currentColor" height="1em" width="1em" aria-hidden="true">
                        <path
                          d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"
                        />
                      </svg>
                    </span>
                    <span class="font-display text-[1.15rem] font-medium leading-[1.1] tracking-tight sm:text-[1.3rem]">
                      Joyfully Accept
                    </span>
                    <span
                      class="font-cinzel text-[0.64rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300"
                      [class]="attending() === true ? 'text-ivory-light/85' : 'text-muted'"
                    >
                      I'll be there
                    </span>
                  </button>

                  <!-- Regretfully Decline -->
                  <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="attending() === false"
                    (click)="attending.set(false)"
                    class="flex min-h-34 flex-col items-center justify-center gap-2.5 rounded-xs border px-3 py-5 text-center transition-all duration-300 active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-light"
                    [class]="
                      attending() === false
                        ? 'border-rose-deep bg-gold-glow-16 text-cream shadow-[0_0_0_1px_var(--color-rose-deep)]'
                        : 'border-gold-border-md bg-surface-md text-cream hover:border-gold-high hover:bg-surface-hover'
                    "
                  >
                    <span
                      class="flex h-9 w-9 items-center justify-center rounded-full border text-[13px] transition-colors duration-300"
                      [class]="
                        attending() === false
                          ? 'border-rose-deep bg-rose-deep text-ivory-light'
                          : 'border-gold-border-md text-gold-dark'
                      "
                    >
                      <svg viewBox="0 0 384 512" fill="currentColor" height="1em" width="1em" aria-hidden="true">
                        <path
                          d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
                        />
                      </svg>
                    </span>
                    <span class="font-display text-[1.15rem] font-medium leading-[1.1] tracking-tight sm:text-[1.3rem]">
                      Regretfully Decline
                    </span>
                    <span
                      class="font-cinzel text-[0.64rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-300"
                      [class]="attending() === false ? 'text-rose-deep' : 'text-muted'"
                    >
                      Can't make it
                    </span>
                  </button>
                </div>
              </div>

              <!-- Name Input -->
              <div class="flex flex-col gap-2">
                <label
                  for="rsvp-name"
                  class="font-cinzel text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-gold-dark"
                >
                  Your Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  placeholder="Full name"
                  [ngModel]="guestName()"
                  (ngModelChange)="guestName.set($event)"
                  class="w-full rounded-[2px] border border-gold-border-md bg-surface-md px-4 py-3 font-body text-[0.95rem] text-cream outline-none transition-colors duration-200 placeholder:text-subtle focus:border-rose-deep focus:bg-surface-lg"
                />
              </div>

              <!-- Guests Counter -->
              @if (attending() === true) {
                <div class="-my-1 overflow-hidden py-1" style="animation: fadeInUp 0.4s ease-out both">
                  <div class="flex items-center justify-between gap-4">
                    <div class="flex flex-col gap-1">
                      <span class="font-cinzel text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-gold-dark">
                        Guests
                      </span>
                      <span class="font-body text-xs font-light text-muted">
                        Total people coming, including you
                      </span>
                    </div>
                    <div class="flex items-center rounded-xs border border-gold-border-md bg-surface-md">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        (click)="decrementGuests()"
                        [disabled]="guestCount() <= 1"
                        class="flex h-11 w-11 items-center justify-center text-gold-dark transition-colors hover:bg-surface-hover disabled:opacity-30"
                      >
                        <svg viewBox="0 0 448 512" fill="currentColor" class="text-[11px]" height="1em" width="1em" aria-hidden="true">
                          <path d="M432 256c0 17.7-14.3 32-32 32L48 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l352 0c17.7 0 32 14.3 32 32z" />
                        </svg>
                      </button>
                      <span class="w-10 text-center font-display text-xl text-cream">
                        {{ guestCount() }}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        (click)="incrementGuests()"
                        [disabled]="guestCount() >= 10"
                        class="flex h-11 w-11 items-center justify-center text-gold-dark transition-colors hover:bg-surface-hover disabled:opacity-30"
                      >
                        <svg viewBox="0 0 448 512" fill="currentColor" class="text-[11px]" height="1em" width="1em" aria-hidden="true">
                          <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              }

              <!-- Optional Message -->
              <div class="flex flex-col gap-2">
                <label
                  for="rsvp-msg"
                  class="font-cinzel text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-gold-dark"
                >
                  Message <span class="tracking-[0.15em] text-subtle">(optional)</span>
                </label>
                <textarea
                  id="rsvp-msg"
                  rows="3"
                  placeholder="A little note for the couple..."
                  [ngModel]="message()"
                  (ngModelChange)="message.set($event)"
                  class="w-full resize-none rounded-[2px] border border-gold-border-md bg-surface-md px-4 py-3 font-body text-[0.95rem] text-cream outline-none transition-colors duration-200 placeholder:text-subtle focus:border-rose-deep focus:bg-surface-lg"
                ></textarea>
              </div>

              <span
                class="block h-px w-full"
                style="background: linear-gradient(to right, transparent, var(--color-gold-line-md), transparent)"
              ></span>

              <!-- Submit -->
              <div class="flex flex-col items-center gap-3">
                <button
                  type="button"
                  (click)="sendViaWhatsApp()"
                  [disabled]="!canSend()"
                  class="group relative w-full overflow-hidden rounded-xs border px-8 py-4 transition-all duration-300 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-light"
                  [class]="
                    canSend()
                      ? 'border-transparent bg-rose-deep text-ivory-light shadow-[0_8px_24px_var(--color-gold-glow-35)] hover:brightness-110'
                      : 'border-gold-border-md bg-gold-glow-06 text-gold-dark'
                  "
                >
                  @if (canSend()) {
                    <span
                      class="absolute inset-0 -translate-x-full -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-full"
                      style="
                        background: linear-gradient(
                          105deg,
                          transparent 30%,
                          rgba(255, 246, 242, 0.35) 50%,
                          transparent 70%
                        );
                      "
                    ></span>
                  }
                  <span class="relative flex items-center justify-center gap-2.5">
                    <svg viewBox="0 0 448 512" fill="currentColor" class="text-base" height="1em" width="1em" aria-hidden="true">
                      <path
                        d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                      />
                    </svg>
                    <span class="font-cinzel text-[0.72rem] font-semibold uppercase tracking-[0.3em]">
                      Send via WhatsApp
                    </span>
                  </span>
                </button>
                <p class="text-center font-body text-[0.8rem] font-light text-muted">
                  {{ helperText() }}
                </p>
              </div>
            </div>
          } @else {
            <div
              class="flex flex-col items-center gap-4 py-4 text-center"
              style="animation: fadeInUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both"
            >
              <span
                class="flex h-12 w-12 items-center justify-center rounded-full border border-gold-border-md bg-gold-glow-10 text-rose-deep"
              >
                @if (attending()) {
                  <svg viewBox="0 0 448 512" fill="currentColor" height="1em" width="1em" aria-hidden="true">
                    <path
                      d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"
                    />
                  </svg>
                } @else {
                  <svg viewBox="0 0 512 512" fill="currentColor" class="text-xl" height="1em" width="1em" aria-hidden="true">
                    <path
                      d="M152.313 19.438C138.075 73.11 172.984 126.662 178.25 180.25c-28.744-16.01-71.286-25.18-88.656-43.656 9.36 29.558 51.055 44.096 77.094 66.312-57.236 1.556-101.637 65.75-148.125 79 54.52 31.628 111.427.296 167.437 23.875-27.654 34.76-47.284 67.888-57.97 107.283C148.787 384.2 174.07 351.39 198.72 326c-11.686 54.742 1.313 109.477 28.155 164.22 13.028-52.977 67.36-98.796 75.03-157.533 22.665 36.313 53.4 62.266 83.158 103.938-14.644-51.287-47.12-87.914-64.22-123.625 52.358 5.59 115.075 28.68 168.5 43.47-29.835-58.79-64.534-103.922-107.78-125.158 33.01.717 70.858 5.604 103.312 10.907-33.377-19.14-68.513-28.226-110-33.032 49.013-47.885 68.943-95.774 68.406-143.657-48.033 32.51-96.09 58.57-144.124 74.75 17.206-28.64 40.82-59.57 62-85.468-35.326 20.535-61.807 48.477-88.22 85.094-23.716-46.89-79.993-64.068-120.623-120.47z"
                    />
                  </svg>
                }
              </span>
              <p class="font-display text-[clamp(1.4rem,4.5vw,2rem)] leading-tight tracking-[-0.02em] text-cream">
                {{ attending() ? "We can't wait to celebrate with you!" : 'You will be missed dearly.' }}
              </p>
              <p class="font-cinzel text-[clamp(0.65rem,1.5vw,0.75rem)] font-semibold uppercase tracking-[0.35em] text-gold-dark">
                {{ attending() ? 'see you there' : 'with love & gratitude' }}
              </p>
              <button
                type="button"
                (click)="step.set('form')"
                class="mt-2 font-body text-xs font-light text-muted underline underline-offset-4 transition-colors hover:text-cream"
              >
                Change response
              </button>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class RsvpSectionComponent {
  readonly step = signal<'form' | 'sent'>('form');
  readonly attending = signal<boolean | null>(null);
  readonly guestName = signal('');
  readonly guestCount = signal(1);
  readonly message = signal('');

  readonly canSend = computed(
    () => this.attending() !== null && this.guestName().trim().length > 0
  );

  readonly helperText = computed(() => {
    if (this.attending() === null) return 'Choose a response to continue';
    return this.guestName().trim()
      ? 'WhatsApp will open with your reply ready to send'
      : 'Add your name to send';
  });

  decrementGuests(): void {
    this.guestCount.update((n) => Math.max(1, n - 1));
  }

  incrementGuests(): void {
    this.guestCount.update((n) => Math.min(10, n + 1));
  }

  sendViaWhatsApp(): void {
    if (!this.canSend()) return;

    const lines = [
      `*${WEDDING_CONFIG.coupleTitle} — RSVP*`,
      '',
      this.guestName().trim(),
      '',
      this.attending()
        ? `✅ Joyfully Accepts (Guests: ${this.guestCount()})`
        : '❌ Regretfully Declines',
    ];

    const note = this.message().trim();
    if (note) {
      lines.push('', note);
    }

    const url = `https://wa.me/${WEDDING_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    this.step.set('sent');
  }
}
