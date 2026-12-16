import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { SummaryMetric } from '../../models/portfolio.model';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [Tilt3dDirective, CursorSpotlightDirective, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="summary"
      class="section-contained relative overflow-hidden border-t border-white/[0.06] bg-obsidian py-20 sm:py-28"
    >
      <div
        class="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-electric/45 to-transparent"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <!-- Section Eyebrow & Heading -->
        <div appRevealOnScroll class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              class="inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-[rgba(15,15,25,0.85)] px-3.5 py-1.5"
            >
              <span
                class="h-1.5 w-1.5 rounded-full bg-violet-electric shadow-[0_0_8px_#8b5cf6]"
                aria-hidden="true"
              ></span>
              <span class="font-mono text-[11px] font-medium tracking-[0.18em] text-slate-300 uppercase">
                01 // Profile Overview
              </span>
            </div>

            <h2
              class="mt-4 font-sans text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
            >
              <span class="bg-gradient-to-br from-white via-white to-slate-300/80 bg-clip-text text-transparent">
                Summary
              </span>
            </h2>
          </div>

          <span class="font-mono text-xs text-slate-500">
            ASP.NET CORE • ANGULAR • ALGORITHMIC PRECISION
          </span>
        </div>

        <!-- Editorial Summary Card -->
        <article
          appRevealOnScroll
          [revealDelay]="90"
          appTilt3d
          appCursorSpotlight
          [maxTilt]="2"
          style="--card-accent: #8b5cf6; --card-glow: rgba(139, 92, 246, 0.1);"
          class="obsidian-card mt-8 rounded-2xl p-7 sm:p-9 lg:p-10"
        >
          <div class="flex items-start gap-4">
            <span
              class="mt-2 hidden h-12 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-electric via-cyan-cyber to-emerald-accepted sm:block"
              aria-hidden="true"
            ></span>
            <p class="text-base leading-[1.8] text-slate-200/95 sm:text-lg sm:leading-[1.85]">
              {{ summaryText }}
            </p>
          </div>
        </article>

        <!-- Sleek 3-Metric Strip (Row-Based 80ms Stagger) -->
        <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          @for (metric of metrics(); track metric.value; let idx = $index) {
            <div
              appRevealOnScroll
              [revealDelay]="(idx % 3) * 80"
              appTilt3d
              appCursorSpotlight
              [maxTilt]="3.5"
              [style.--card-accent]="
                metric.accent === 'cyan'
                  ? '#06b6d4'
                  : metric.accent === 'emerald'
                    ? '#10b981'
                    : '#8b5cf6'
              "
              [style.--card-glow]="
                metric.accent === 'cyan'
                  ? 'rgba(6, 182, 212, 0.1)'
                  : metric.accent === 'emerald'
                    ? 'rgba(16, 185, 129, 0.1)'
                    : 'rgba(139, 92, 246, 0.1)'
              "
              class="obsidian-card flex items-center justify-between gap-4 rounded-2xl px-6 py-5"
            >
              <div>
                <p class="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                  {{ metric.label }}
                </p>
                <p
                  class="mt-1.5 font-sans text-lg font-bold tracking-tight sm:text-xl"
                  [class.text-cyan-cyber]="metric.accent === 'cyan'"
                  [class.text-violet-electric]="metric.accent === 'violet'"
                  [class.text-emerald-accepted]="metric.accent === 'emerald'"
                >
                  {{ metric.value }}
                </p>
                <p class="mt-1 font-mono text-[11px] text-slate-400">{{ metric.detail }}</p>
              </div>
              <span
                class="h-2.5 w-2.5 shrink-0 rounded-full"
                [class.bg-cyan-cyber]="metric.accent === 'cyan'"
                [class.bg-violet-electric]="metric.accent === 'violet'"
                [class.bg-emerald-accepted]="metric.accent === 'emerald'"
                aria-hidden="true"
              ></span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class SummaryComponent {
  protected readonly summaryText =
    'Full-Stack Developer specializing in ASP.NET Core, .NET, C#, SQL Server, and Angular, with a focus on designing scalable web applications. Codeforces Expert and four-time ECPC Finalist, with experience mentoring university students through technical sessions in the ICPC community. Experienced in building end-to-end systems, from REST APIs and SQL Server data layers to Angular frontends, with hands-on experience in unit testing and CI/CD.';

  protected readonly metrics = signal<readonly SummaryMetric[]>([
    {
      label: 'Competitive Programming',
      value: 'Codeforces Expert',
      detail: 'Handle: Shady_Mo',
      accent: 'cyan',
    },
    {
      label: 'ICPC / National Finals',
      value: '4x ECPC Finalist',
      detail: 'Egyptian Collegiate Programming Contest',
      accent: 'violet',
    },
    {
      label: 'Algorithmic AI Training',
      value: '80+ AI Reasoning Problems',
      detail: 'Python • Graphs • Segment Trees • DP',
      accent: 'emerald',
    },
  ]);
}
