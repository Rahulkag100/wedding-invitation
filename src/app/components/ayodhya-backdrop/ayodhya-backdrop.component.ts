import { Component } from '@angular/core';

@Component({
  selector: 'app-ayodhya-backdrop',
  standalone: true,
  template: `
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-vn-ivory"
      style="contain: strict; transform: translateZ(0)"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(80%_40%_at_50%_0%,rgba(255,244,214,0.85),transparent)]"
      ></div>

      <!-- Center Mandala -->
      <div class="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[130vw] max-w-[800px] opacity-[0.12]">
        <span
          class="absolute inset-[6%]"
          style="background: radial-gradient(closest-side, rgba(255, 170, 40, 0.4), transparent)"
        ></span>
        <svg
          viewBox="0 0 400 400"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="relative w-full will-change-transform motion-reduce:animate-none text-[#e8730c] animate-[slowSpin_120s_linear_infinite]"
        >
          <circle cx="200" cy="200" r="192" />
          <circle cx="200" cy="200" r="178" stroke-dasharray="2 7" />
          @for (angle of outer24; track angle) {
            <path
              d="M200 24 L214 120 L186 120 Z"
              fill="currentColor"
              fill-opacity="0.10"
              [attr.transform]="'rotate(' + angle + ' 200 200)'"
             
            />
          }
          <g
            class="origin-center will-change-transform animate-[slowSpin_45s_linear_infinite] [animation-direction:reverse] motion-reduce:animate-none text-[#c98a0b]"
          >
            <circle cx="200" cy="200" r="120" />
            @for (angle of inner24; track angle) {
              <ellipse
                cx="200"
                cy="148"
                rx="9"
                ry="34"
                fill="currentColor"
                fill-opacity="0.14"
                [attr.transform]="'rotate(' + angle + ' 200 200)'"
               
              />
            }
          </g>
          <circle cx="200" cy="200" r="46" />
          <circle cx="200" cy="200" r="24" />
          <circle cx="200" cy="200" r="8" fill="currentColor" fill-opacity="0.55" />
        </svg>
      </div>

      <!-- Top-Right Mandala -->
      <div class="absolute -right-[38%] -top-[8%] w-[90vw] max-w-[560px] opacity-[0.28]">
        <span
          class="absolute inset-[6%]"
          style="background: radial-gradient(closest-side, rgba(224, 160, 16, 0.3), transparent)"
        ></span>
        <svg
          viewBox="0 0 400 400"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="relative w-full will-change-transform motion-reduce:animate-none text-[#c98a0b] animate-[slowSpin_80s_linear_infinite]"
        >
          <circle cx="200" cy="200" r="192" />
          <circle cx="200" cy="200" r="178" stroke-dasharray="2 7" />
          @for (angle of outer16; track angle) {
            <path
              d="M200 24 L214 120 L186 120 Z"
              fill="currentColor"
              fill-opacity="0.10"
              [attr.transform]="'rotate(' + angle + ' 200 200)'"
             
            />
          }
          <g
            class="origin-center will-change-transform animate-[slowSpin_45s_linear_infinite] [animation-direction:reverse] motion-reduce:animate-none text-[#e8730c]"
          >
            <circle cx="200" cy="200" r="120" />
            @for (angle of inner16; track angle) {
              <ellipse
                cx="200"
                cy="148"
                rx="9"
                ry="34"
                fill="currentColor"
                fill-opacity="0.14"
                [attr.transform]="'rotate(' + angle + ' 200 200)'"
               
              />
            }
          </g>
          <circle cx="200" cy="200" r="46" />
          <circle cx="200" cy="200" r="24" />
          <circle cx="200" cy="200" r="8" fill="currentColor" fill-opacity="0.55" />
        </svg>
      </div>

      <!-- Mid-Left Mandala -->
      <div class="absolute -left-[34%] top-[34%] w-[70vw] max-w-[440px] opacity-[0.24]">
        <span
          class="absolute inset-[6%]"
          style="background: radial-gradient(closest-side, rgba(240, 120, 30, 0.28), transparent)"
        ></span>
        <svg
          viewBox="0 0 400 400"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="relative w-full will-change-transform motion-reduce:animate-none text-[#e8730c] animate-[slowSpin_60s_linear_infinite] [animation-direction:reverse]"
        >
          <circle cx="200" cy="200" r="192" />
          <circle cx="200" cy="200" r="178" stroke-dasharray="2 7" />
          @for (angle of outer12; track angle) {
            <path
              d="M200 24 L214 120 L186 120 Z"
              fill="currentColor"
              fill-opacity="0.10"
              [attr.transform]="'rotate(' + angle + ' 200 200)'"
             
            />
          }
          <g
            class="origin-center will-change-transform animate-[slowSpin_45s_linear_infinite] [animation-direction:reverse] motion-reduce:animate-none text-[#1f6f8b]"
          >
            <circle cx="200" cy="200" r="120" />
            @for (angle of inner12; track angle) {
              <ellipse
                cx="200"
                cy="148"
                rx="9"
                ry="34"
                fill="currentColor"
                fill-opacity="0.14"
                [attr.transform]="'rotate(' + angle + ' 200 200)'"
               
              />
            }
          </g>
          <circle cx="200" cy="200" r="46" />
          <circle cx="200" cy="200" r="24" />
          <circle cx="200" cy="200" r="8" fill="currentColor" fill-opacity="0.55" />
        </svg>
      </div>

      <!-- Top Pataka Toran Banner -->
      <svg aria-hidden="true" class="absolute inset-x-0 top-0 h-12 w-full opacity-[0.45]">
        <defs>
          <pattern id="pataka" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M2 4 L22 4 L12 34 Z" fill="#e8730c" fill-opacity="0.55" stroke="#8a2b0e" stroke-width="0.8" />
            <path d="M26 4 L46 4 L36 34 Z" fill="#e0a010" fill-opacity="0.6" stroke="#8a2b0e" stroke-width="0.8" />
            <circle cx="12" cy="38" r="1.8" fill="#c98a0b" />
            <circle cx="36" cy="38" r="1.8" fill="#e8730c" />
          </pattern>
        </defs>
        <rect width="100%" height="2" y="2" fill="#8a2b0e" fill-opacity="0.7" />
        <rect width="100%" height="100%" fill="url(#pataka)" />
      </svg>

      <!-- Bottom Ayodhya Temple Silhouette -->
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMax slice"
        class="absolute inset-x-0 bottom-[7%] h-[26vh] w-full fill-[#8a2b0e] opacity-[0.17]"
      >
        <rect x="0" y="156" width="1200" height="22" />
        @for (x of battlementsX; track x) {
          <rect [attr.x]="x" y="148" width="10" height="9" />
        }
        <rect x="330" y="116" width="540" height="6" />
        @for (x of pillarsX; track x) {
          <rect [attr.x]="x" y="122" width="5" height="30" />
        }
        <rect x="320" y="150" width="560" height="6" />
        <rect x="300" y="156" width="600" height="8" />
        <g>
          <path d="M540 140 Q544.8 75.1 583.2 38 L596 30 L604 30 L616.8 38 Q655.2 75.1 660 140 Z" />
          <rect x="568.08" y="55.04" width="63.84" height="3.5" rx="1.5" />
          <rect x="559.5" y="81" width="81" height="3.5" rx="1.5" />
          <rect x="551.7" y="104.6" width="96.6" height="3.5" rx="1.5" />
          <ellipse cx="600" cy="28" rx="7" ry="4" />
          <rect x="599" y="16" width="2" height="8" />
          <circle cx="600" cy="14" r="2.4" />
        </g>
        <g>
          <path d="M439 140 Q442.12 102.6 467.08 88 L474 80 L482 80 L488.92 88 Q513.88 102.6 517 140 Z" />
          <rect x="457.252" y="91.04" width="41.496" height="3.5" rx="1.5" />
          <rect x="451.675" y="106" width="52.65" height="3.5" rx="1.5" />
          <rect x="446.605" y="119.6" width="62.79" height="3.5" rx="1.5" />
          <ellipse cx="478" cy="78" rx="7" ry="4" />
          <rect x="477" y="66" width="2" height="8" />
          <circle cx="478" cy="64" r="2.4" />
        </g>
        <g>
          <path d="M683 140 Q686.12 102.6 711.08 88 L718 80 L726 80 L732.92 88 Q757.88 102.6 761 140 Z" />
          <rect x="701.252" y="91.04" width="41.496" height="3.5" rx="1.5" />
          <rect x="695.675" y="106" width="52.65" height="3.5" rx="1.5" />
          <rect x="690.605" y="119.6" width="62.79" height="3.5" rx="1.5" />
          <ellipse cx="722" cy="78" rx="7" ry="4" />
          <rect x="721" y="66" width="2" height="8" />
          <circle cx="722" cy="64" r="2.4" />
        </g>
        <g>
          <path d="M352 140 Q354.24 120.2 372.16 120 L376 112 L384 112 L387.84 120 Q405.76 120.2 408 140 Z" />
          <rect x="365.104" y="114.08" width="29.792" height="3.5" rx="1.5" />
          <rect x="361.1" y="122" width="37.8" height="3.5" rx="1.5" />
          <rect x="357.46" y="129.2" width="45.08" height="3.5" rx="1.5" />
          <ellipse cx="380" cy="110" rx="7" ry="4" />
          <rect x="379" y="98" width="2" height="8" />
          <circle cx="380" cy="96" r="2.4" />
        </g>
        <g>
          <path d="M792 140 Q794.24 120.2 812.16 120 L816 112 L824 112 L827.84 120 Q845.76 120.2 848 140 Z" />
          <rect x="805.104" y="114.08" width="29.792" height="3.5" rx="1.5" />
          <rect x="801.1" y="122" width="37.8" height="3.5" rx="1.5" />
          <rect x="797.46" y="129.2" width="45.08" height="3.5" rx="1.5" />
          <ellipse cx="820" cy="110" rx="7" ry="4" />
          <rect x="819" y="98" width="2" height="8" />
          <circle cx="820" cy="96" r="2.4" />
        </g>
        <rect x="599" y="-6" width="2" height="22" />
        <path d="M601 -4 L634 4 L601 12 Z" fill="#e8730c" />
      </svg>

      <!-- Sarayu River Waves -->
      <svg aria-hidden="true" class="absolute inset-x-0 bottom-[1.2%] h-[6%] min-h-6 w-full text-[#1f6f8b]">
        <defs>
          <pattern id="sarayuA" width="60" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 7 Q15 0 30 7 T60 7" fill="none" stroke="currentColor" stroke-width="1.3" />
          </pattern>
          <pattern id="sarayuB" width="60" height="14" patternUnits="userSpaceOnUse" patternTransform="translate(30 0)">
            <path d="M0 7 Q15 0 30 7 T60 7" fill="none" stroke="currentColor" stroke-width="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="currentColor" fill-opacity="0.05" />
        <rect width="100%" height="14" y="2" fill="url(#sarayuA)" opacity="0.5" />
        <rect width="100%" height="14" y="16" fill="url(#sarayuB)" opacity="0.35" />
      </svg>

      <!-- Floating Diya Caravan -->
      <div
        class="absolute bottom-[3.5%] left-0 flex w-fit opacity-[0.55] will-change-transform animate-[caravan_70s_linear_infinite] motion-reduce:animate-none"
      >
        @for (delay of diyaDelays; track delay) {
          <svg viewBox="0 0 40 40" class="h-8 w-8 shrink-0" style="margin-right: 28px">
            <path
              class="animate-pulse motion-reduce:animate-none"
              [style.animationDelay]="delay"
              d="M20 4 Q27 14 20 22 Q13 14 20 4 Z"
              fill="#f5a30a"
            />
            <path d="M6 24 Q20 40 34 24 Z" fill="#c9540b" />
            <rect x="6" y="23" width="28" height="2.5" rx="1.2" fill="#8a2b0e" />
          </svg>
        }
      </div>

      <div
        class="absolute inset-x-0 bottom-[1.2%] h-2 bg-[radial-gradient(circle,#e8730c_1.6px,transparent_2.2px)] bg-size-[14px_8px] opacity-35"
      ></div>
      <div
        class="absolute inset-x-0 bottom-0 h-[1.2%] min-h-1 bg-[linear-gradient(to_right,#e8730c_0_33.3%,#e0a010_33.3%_66.6%,#1f6f8b_66.6%)] opacity-75"
      ></div>
    </div>
  `,
})
export class AyodhyaBackdropComponent {
  readonly outer24 = Array.from({ length: 24 }, (_, i) => i * 15);
  readonly inner24 = Array.from({ length: 24 }, (_, i) => i * 15 + 7.5);
  readonly outer16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  readonly inner16 = Array.from({ length: 16 }, (_, i) => i * 22.5 + 11.25);
  readonly outer12 = Array.from({ length: 12 }, (_, i) => i * 30);
  readonly inner12 = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
  readonly battlementsX = Array.from({ length: 75 }, (_, i) => 3 + i * 16);
  readonly pillarsX = Array.from({ length: 28 }, (_, i) => +(338 + i * 19.2).toFixed(2));
  readonly diyaDelays = ['0s', '0.4s', '0.8s', '1.2s'];
}
