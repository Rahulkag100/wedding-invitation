import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
  host: {
    '[class.reveal-hidden]': '!visible()',
    '[class.reveal-visible]': 'visible()',
    '[style.transitionDelay.ms]': 'visible() ? revealDelay : 0',
  },
})
export class RevealOnScrollDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;

  @Input() revealThreshold = 0.04;
  @Input() revealDelay = 0;
  readonly visible = signal(false);

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          this.observer?.disconnect();
          this.observer = null;
          this.rafId = requestAnimationFrame(() => {
            this.visible.set(true);
            this.rafId = null;
          });
        }
      },
      {
        threshold: this.revealThreshold,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
