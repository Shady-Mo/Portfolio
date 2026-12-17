import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { AccentTone } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

interface SummaryBentoStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly accent: AccentTone;
  readonly icon: 'codeforces' | 'trophy' | 'cpu' | 'cap';
}

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './summary.component.css',
  template: `
    <section
      id="summary"
      class="section-contained relative overflow-hidden border-t border-white/[0.06] bg-obsidian py-20 sm:py-28"
    >
      <div
        class="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-electric/45 to-transparent"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Unified Centered Section Header -->
        <app-section-header
          eyebrow="01 // Profile Overview"
          title="Summary"
          subtitle="The full-stack systems I engineer and the competitive programming rigor behind them."
        />

        <!-- Asymmetric 2-Column Editorial Bio + C# Identity Window + 2x2 Bento Proof Grid -->
        <div class="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_390px] lg:gap-12">
          <!-- Left Column: Accent-Rail Bio + macOS Profile.cs Code Window -->
          <div class="min-w-0 space-y-7">
            <div appRevealOnScroll [revealDelay]="60" class="flex items-stretch gap-5">
              <span
                class="w-0.5 shrink-0 rounded-full bg-gradient-to-b from-violet-electric via-cyan-cyber to-emerald-accepted/60"
                aria-hidden="true"
              ></span>

              <div class="space-y-4 text-sm leading-[1.8] text-slate-300 sm:text-base sm:leading-[1.85]">
                <p>
                  Full-Stack Developer specializing in
                  <span class="font-semibold text-white">ASP.NET Core</span>,
                  <span class="font-medium text-cyan-cyber">.NET</span>,
                  <span class="font-medium text-violet-300">C#</span>,
                  <span class="font-medium text-cyan-cyber">SQL Server</span>, and
                  <span class="font-medium text-violet-300">Angular</span>, focused on designing
                  scalable end-to-end web applications from REST APIs and data layers to responsive
                  frontends with hands-on unit testing and CI/CD.
                </p>
                <p>
                  <span class="font-medium text-cyan-cyber">Codeforces Expert</span>,
                  <span class="font-semibold text-white">four-time ECPC Finalist</span>, and
                  <span class="font-medium text-violet-300">ITI 9-Month PD graduate</span>, with
                  experience mentoring university students through technical sessions in the
                  <span class="font-medium text-emerald-accepted">ICPC community</span>.
                </p>
              </div>
            </div>

            <!-- macOS C# Identity Code Window (Profile.cs) -->
            <div
              appRevealOnScroll
              [revealDelay]="130"
              class="code-win overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0a14]"
            >
              <!-- Window Titlebar -->
              <div class="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                <div class="flex items-center gap-4">
                  <div class="flex items-center gap-1.5" aria-hidden="true">
                    <span class="h-2.5 w-2.5 rounded-full bg-rose-500/80"></span>
                    <span class="h-2.5 w-2.5 rounded-full bg-amber-400/80"></span>
                    <span class="h-2.5 w-2.5 rounded-full bg-emerald-accepted/80"></span>
                  </div>
                  <div class="code-tab inline-flex items-center gap-2 rounded-t-md px-3 py-1 font-mono text-[11px] font-medium text-slate-200">
                    <span class="rounded bg-violet-electric/25 px-1.5 py-0.5 text-[9px] font-bold text-violet-300">C#</span>
                    <span>Profile.cs</span>
                  </div>
                </div>
                <span class="hidden font-mono text-[10px] tracking-wider text-slate-400 uppercase sm:inline">
                  .NET 10 • Strict
                </span>
              </div>

              <!-- Syntax-Highlighted C# Record -->
              <div class="px-3.5 py-4 font-mono text-[11.5px] leading-6 sm:overflow-x-auto sm:px-5 sm:text-[13px] sm:leading-7">
                <div class="code-row flex gap-3 rounded px-1.5 sm:gap-4 sm:px-2">
                  <span class="w-4 shrink-0 select-none text-right text-slate-500">1</span>
                  <span class="min-w-0 break-words sm:whitespace-nowrap">
                    <span class="text-violet-400">var</span>
                    <span class="text-white"> shady </span>
                    <span class="text-slate-400">= </span>
                    <span class="text-violet-400">new </span>
                    <span class="text-cyan-cyber">FullStackEngineer</span><span class="text-slate-400">(&#123;</span>
                  </span>
                </div>
                <div class="code-row flex gap-3 rounded px-1.5 sm:gap-4 sm:px-2">
                  <span class="w-4 shrink-0 select-none text-right text-slate-500">2</span>
                  <span class="min-w-0 pl-2.5 break-words sm:pl-4 sm:whitespace-nowrap">
                    <span class="text-sky-300">Stack</span><span class="text-slate-400">: [</span><span class="text-emerald-300">&quot;.NET&quot;</span><span class="text-slate-400">, </span><span class="text-emerald-300">&quot;Angular&quot;</span><span class="text-slate-400">, </span><span class="text-emerald-300">&quot;SQL Server&quot;</span><span class="text-slate-400">, </span><span class="text-emerald-300">&quot;C++&quot;</span><span class="text-slate-400">],</span>
                  </span>
                </div>
                <div class="code-row flex gap-3 rounded px-1.5 sm:gap-4 sm:px-2">
                  <span class="w-4 shrink-0 select-none text-right text-slate-500">3</span>
                  <span class="min-w-0 pl-2.5 break-words sm:pl-4 sm:whitespace-nowrap">
                    <span class="text-sky-300">Pedigree</span><span class="text-slate-400">: </span><span class="text-emerald-300">&quot;Codeforces Expert • 4x ECPC Finalist&quot;</span><span class="text-slate-400">,</span>
                  </span>
                </div>
                <div class="code-row code-active flex gap-3 rounded px-1.5 sm:gap-4 sm:px-2">
                  <span class="w-4 shrink-0 select-none text-right text-violet-300">4</span>
                  <span class="min-w-0 pl-2.5 break-words sm:pl-4 sm:whitespace-nowrap">
                    <span class="text-sky-300">Principle</span><span class="text-slate-400">: </span><span class="text-emerald-300">&quot;algorithmic rigor, production scale&quot;</span><span class="text-slate-400">,</span><span class="code-caret ml-0.5 inline-block h-3.5 w-[2px] align-middle bg-cyan-cyber" aria-hidden="true"></span>
                  </span>
                </div>
                <div class="code-row flex gap-3 rounded px-1.5 sm:gap-4 sm:px-2">
                  <span class="w-4 shrink-0 select-none text-right text-slate-500">5</span>
                  <span class="text-slate-400">&#125;);</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: 2x2 Bento Proof Grid -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            @for (stat of stats(); track stat.id; let idx = $index) {
              <article
                appRevealOnScroll
                [revealDelay]="(idx % 2) * 80 + 80"
                appCursorSpotlight
                [attr.data-accent]="stat.accent"
                class="obsidian-card s-bento group relative flex min-h-[144px] flex-col justify-between overflow-hidden rounded-2xl p-5"
              >
                <span class="s-top" aria-hidden="true"></span>

                <div class="relative z-10 flex items-center justify-between">
                  <span
                    class="s-ico flex h-9 w-9 items-center justify-center rounded-xl"
                    aria-hidden="true"
                  >
                    @switch (stat.icon) {
                      @case ('codeforces') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="10" width="4.5" height="11" rx="1.2" fill="currentColor" opacity="0.65" />
                          <rect x="9.75" y="4" width="4.5" height="17" rx="1.2" fill="currentColor" />
                          <rect x="16.5" y="13" width="4.5" height="8" rx="1.2" fill="currentColor" opacity="0.8" />
                        </svg>
                      }
                      @case ('trophy') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                          <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
                        </svg>
                      }
                      @case ('cpu') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                          <rect x="6" y="6" width="12" height="12" rx="2" />
                          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
                          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                        </svg>
                      }
                      @case ('cap') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                          <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                        </svg>
                      }
                    }
                  </span>
                </div>

                <div class="relative z-10 mt-4">
                  <p class="s-val font-sans text-2xl font-black tracking-tight sm:text-[1.75rem]">
                    {{ stat.value }}
                  </p>
                  <p class="mt-1 font-sans text-xs font-semibold text-white">
                    {{ stat.label }}
                  </p>
                  <p class="mt-0.5 font-mono text-[11px] leading-snug text-slate-300/85">
                    {{ stat.detail }}
                  </p>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SummaryComponent {
  protected readonly stats = signal<readonly SummaryBentoStat[]>([
    {
      id: 'cf',
      value: 'Expert',
      label: 'Codeforces Rank',
      detail: 'Handle: Shady_Mo',
      accent: 'cyan',
      icon: 'codeforces',
    },
    {
      id: 'ecpc',
      value: '4×',
      label: 'ECPC Finalist',
      detail: 'National ICPC Finals',
      accent: 'violet',
      icon: 'trophy',
    },
    {
      id: 'ai',
      value: '80+',
      label: 'AI Reasoning Tasks',
      detail: 'Graphs • SegTrees • DP',
      accent: 'emerald',
      icon: 'cpu',
    },
    {
      id: 'gpa',
      value: '3.67',
      label: 'B.Sc. CS GPA / 4.0',
      detail: 'Very Good • Grad: Excellent',
      accent: 'violet',
      icon: 'cap',
    },
  ]);
}
