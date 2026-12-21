import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-down-button',
  standalone: true,
  template: `
    @if (visible()) {
      <button
        type="button"
        (click)="scrollDown()"
        aria-label="Scroll down"
        class="fixed bottom-6 right-5 z-9990 flex items-center justify-center transition-all duration-300 active:scale-92 sm:bottom-8 sm:right-7"
        style="
          width: 42px;
          height: 42px;
          border: 1px solid rgba(200, 164, 93, 0.35);
          background: rgba(18, 11, 8, 0.72);
          backdrop-filter: blur(12px);
          animation: scaleFadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        "
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#c8a45d"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    }
  `,
})
export class ScrollDownButtonComponent implements OnInit, OnDestroy {
  readonly visible = signal(false);

  private readonly updateVisibility = (): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    const pastHero = y >= vh * 0.5;
    const atBottom = y + vh >= docH - 40;
    this.visible.set(pastHero && !atBottom);
  };

  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    this.updateVisibility();
    window.addEventListener('scroll', this.updateVisibility, { passive: true });
    window.addEventListener('resize', this.updateVisibility, { passive: true });
  }

  ngOnDestroy(): void {
    if (typeof window === 'undefined') return;
    window.removeEventListener('scroll', this.updateVisibility);
    window.removeEventListener('resize', this.updateVisibility);
  }

  scrollDown(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const nextTop = Math.min(maxScroll, Math.round(window.scrollY + window.innerHeight * 0.85));
    window.scrollTo({ top: nextTop, behavior: 'smooth' });
  }
}
