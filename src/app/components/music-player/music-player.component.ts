import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-music-player',
  standalone: true,
  template: `
    <audio
      #audioRef
      src="/audio/mangal-rang.mp3"
      preload="auto"
      autoplay
      (error)="onAudioError($event)"
    ></audio>

    <div class="fixed bottom-6 left-5 z-9990 sm:bottom-8 sm:left-7" data-music-control>
      <button
        type="button"
        (click)="audio.toggle()"
        [attr.aria-label]="audio.isPlaying() ? 'Play music' : 'Pause music'"
        class="relative flex items-center justify-center transition-transform active:scale-92"
        style="
          width: 42px;
          height: 42px;
          border: 1px solid rgba(200, 164, 93, 0.35);
          background: rgba(18, 11, 8, 0.72);
          backdrop-filter: blur(12px);
          animation: scaleFadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1.5s both;
        "
      >
        @if (audio.isPlaying()) {
          <span
            class="absolute inset-0 pointer-events-none"
            style="
              border: 1px solid rgba(200, 164, 93, 0.3);
              animation: musicRing 2s ease-out infinite;
            "
          ></span>
        }

        <div class="relative z-10">
          @if (audio.isPlaying()) {
            <div class="flex items-end gap-[2.5px]" style="height: 14px">
              @for (bar of bars; track $index) {
                <span
                  class="w-0.5 rounded-full bg-gold block origin-bottom"
                  [style.height]="'14px'"
                  [style.animation]="
                    'eqBar 1.1s ease-in-out ' + $index * 0.13 + 's infinite'
                  "
                ></span>
              }
            </div>
          } @else {
            <div
              style="
                width: 0;
                height: 0;
                border-top: 5px solid transparent;
                border-bottom: 5px solid transparent;
                border-left: 9px solid #c8a45d;
                margin-left: 2px;
              "
            ></div>
          }
        </div>
      </button>
    </div>
  `,
})
export class MusicPlayerComponent implements AfterViewInit, OnDestroy {
  readonly audio = inject(AudioService);
  readonly bars = [0.6, 1, 0.75, 0.45, 0.85];

  @ViewChild('audioRef', { static: true }) audioRef!: ElementRef<HTMLAudioElement>;
  private unregister: (() => void) | null = null;

  ngAfterViewInit(): void {
    this.unregister = this.audio.register(this.audioRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.unregister?.();
  }

  onAudioError(event: Event): void {
    const el = event.currentTarget as HTMLAudioElement | null;
    console.error('Audio playback error:', el?.error);
  }
}
