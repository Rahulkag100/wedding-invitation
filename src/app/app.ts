import { Component, OnDestroy, OnInit, ViewChild, effect, signal } from '@angular/core';
import { AyodhyaBackdropComponent } from './components/ayodhya-backdrop/ayodhya-backdrop.component';
import { CustomCursorComponent } from './components/custom-cursor/custom-cursor.component';
import { MusicPlayerComponent } from './components/music-player/music-player.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { GaneshaMantraComponent } from './components/ganesha-mantra/ganesha-mantra.component';
import { LotusDividerComponent } from './components/lotus-divider/lotus-divider.component';
import { CountdownSectionComponent } from './components/countdown-section/countdown-section.component';
import { CoupleSectionComponent } from './components/couple-section/couple-section.component';
import { CelebrationsSectionComponent } from './components/celebrations-section/celebrations-section.component';
import { CoupleGalleryComponent } from './components/couple-gallery/couple-gallery.component';
import { RsvpSectionComponent } from './components/rsvp-section/rsvp-section.component';
import { BlessingSectionComponent } from './components/blessing-section/blessing-section.component';
import { VenueSectionComponent } from './components/venue-section/venue-section.component';
import { RsvpComplimentsSectionComponent } from './components/rsvp-compliments-section/rsvp-compliments-section.component';
import { FooterSectionComponent } from './components/footer-section/footer-section.component';
import { ScrollDownButtonComponent } from './components/scroll-down-button/scroll-down-button.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AyodhyaBackdropComponent,
    CustomCursorComponent,
    MusicPlayerComponent,
    HeroSectionComponent,
    GaneshaMantraComponent,
    LotusDividerComponent,
    CountdownSectionComponent,
    CoupleSectionComponent,
    CelebrationsSectionComponent,
    CoupleGalleryComponent,
    RsvpSectionComponent,
    BlessingSectionComponent,
    VenueSectionComponent,
    RsvpComplimentsSectionComponent,
    FooterSectionComponent,
    ScrollDownButtonComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  readonly introComplete = signal(false);

  @ViewChild(HeroSectionComponent) heroSection?: HeroSectionComponent;

  private readonly onPageShow = (event: PageTransitionEvent): void => {
    if (event.persisted) {
      this.resetToInitialState();
    }
  };

  private readonly onBeforeUnload = (): void => {
    this.scrollToTopInstant();
  };

  constructor() {
    effect(() => {
      this.applyOverflowLock(this.introComplete());
    });
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      this.scrollToTopInstant();
      window.addEventListener('pageshow', this.onPageShow);
      window.addEventListener('beforeunload', this.onBeforeUnload);
    }
    this.applyOverflowLock(false);
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('pageshow', this.onPageShow);
      window.removeEventListener('beforeunload', this.onBeforeUnload);
    }
    this.applyOverflowLock(true);
  }

  onIntroEnded(): void {
    this.introComplete.set(true);
  }

  private resetToInitialState(): void {
    this.introComplete.set(false);
    this.heroSection?.reset();
    this.scrollToTopInstant();
    this.applyOverflowLock(false);
  }

  private scrollToTopInstant(): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    if (typeof document !== 'undefined') {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }

  private applyOverflowLock(unlocked: boolean): void {
    if (typeof document === 'undefined') return;
    const value = unlocked ? 'auto' : 'hidden';
    document.documentElement.style.overflow = value;
    document.body.style.overflow = value;
  }
}
