import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appRevealOnScroll class="flex flex-col items-center text-center">
      <!-- Centered Monospace Eyebrow Pill -->
      <div
        class="inline-flex items-center gap-2 rounded-full border border-violet-electric/30 bg-violet-electric/[0.08] px-3.5 py-1.5"
      >
        <span
          class="animate-status-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-violet-electric shadow-[0_0_8px_#8b5cf6]"
          aria-hidden="true"
        ></span>
        <span class="font-mono text-[11px] font-semibold tracking-[0.18em] text-violet-200 uppercase">
          {{ eyebrow() }}
        </span>
      </div>

      <!-- Bold White-to-Silver Gradient Heading -->
      <h2 class="mt-4 text-balance font-sans text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">
        <span class="bg-gradient-to-br from-white via-white to-slate-300/80 bg-clip-text text-transparent">
          {{ title() }}
        </span>
      </h2>

      <!-- Signature Glowing Violet-to-Cyan Divider -->
      <div class="mt-3.5 flex items-center gap-2" aria-hidden="true">
        <span class="h-[3px] w-12 rounded-full bg-gradient-to-r from-violet-electric to-cyan-cyber"></span>
        <span class="h-1.5 w-1.5 rounded-full bg-cyan-cyber shadow-[0_0_8px_#06b6d4]"></span>
        <span class="h-px w-16 bg-white/15"></span>
      </div>

      <!-- Centered 1-Line Muted Subtitle -->
      <p class="mt-4 max-w-2xl text-balance text-sm leading-relaxed text-slate-300/85 sm:text-base">
        {{ subtitle() }}
      </p>
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
