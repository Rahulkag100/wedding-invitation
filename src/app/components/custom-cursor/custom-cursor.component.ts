import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  template: `
    <div #dotRef class="cursor-dot hidden" aria-hidden="true"></div>
    <div #ringRef class="cursor-ring hidden" aria-hidden="true"></div>
  `,
})
export class CustomCursorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('dotRef', { static: true }) dotRef!: ElementRef<HTMLDivElement>;
  @ViewChild('ringRef', { static: true }) ringRef!: ElementRef<HTMLDivElement>;

  private rafId: number | null = null;
  private cleanupFns: Array<() => void> = [];

  ngAfterViewInit(): void {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const dot = this.dotRef.nativeElement;
    const ring = this.ringRef.nativeElement;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let initialized = false;

    const scheduleTick = () => {
      if (this.rafId === null) {
        this.rafId = requestAnimationFrame(animateRing);
      }
    };

    const animateRing = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.16;
      ringY += dy * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        this.rafId = requestAnimationFrame(animateRing);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        this.rafId = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!initialized) {
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        initialized = true;
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      dot.classList.remove('hidden');
      ring.classList.remove('hidden');
      scheduleTick();
    };

    const onPointerOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("a, button, [role='button'], [role='radio'], input, textarea, label, select")
      ) {
        ring.classList.add('hovering');
      }
    };

    const onPointerOut = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("a, button, [role='button'], [role='radio'], input, textarea, label, select")
      ) {
        ring.classList.remove('hovering');
      }
    };

    const hideCursor = () => {
      dot.classList.add('hidden');
      ring.classList.add('hidden');
    };

    const showCursor = () => {
      if (!initialized) return;
      dot.classList.remove('hidden');
      ring.classList.remove('hidden');
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onPointerOver, { passive: true });
    document.addEventListener('mouseout', onPointerOut, { passive: true });
    document.addEventListener('mouseleave', hideCursor);
    document.addEventListener('mouseenter', showCursor);

    this.cleanupFns.push(
      () => document.removeEventListener('mousemove', onMouseMove),
      () => document.removeEventListener('mouseover', onPointerOver),
      () => document.removeEventListener('mouseout', onPointerOut),
      () => document.removeEventListener('mouseleave', hideCursor),
      () => document.removeEventListener('mouseenter', showCursor)
    );
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.cleanupFns.forEach((fn) => fn());
  }
}
