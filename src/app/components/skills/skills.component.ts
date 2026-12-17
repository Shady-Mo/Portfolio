import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { SkillCategory, SkillFilterTab } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [Tilt3dDirective, CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent {
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly activePillEl = viewChild<ElementRef<HTMLElement>>('activePill');
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabBtn');

  protected readonly tabs: readonly SkillFilterTab[] = [
    'All',
    'Languages',
    'Backend',
    'Frontend',
    'Databases',
    'Tools & DevOps',
    'Fundamentals & Architecture',
  ];

  protected readonly selectedTab = signal<SkillFilterTab>('All');
  protected readonly transitionVersion = signal(0);

  protected readonly categories = signal<readonly SkillCategory[]>([
    {
      id: 'languages',
      title: 'Languages',
      icon: 'terminal',
      filterGroup: 'Languages',
      accent: 'violet',
      bentoSpanClass: 'lg:col-span-2',
      skills: ['C#', 'C++', 'C', 'Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      id: 'backend',
      title: 'Backend',
      icon: 'server',
      filterGroup: 'Backend',
      accent: 'cyan',
      bentoSpanClass: 'lg:col-span-2',
      skills: ['ASP.NET Core', 'ASP.NET MVC', 'Entity Framework Core', 'LINQ', 'REST APIs', 'gRPC'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'layout',
      filterGroup: 'Frontend',
      accent: 'emerald',
      bentoSpanClass: 'lg:col-span-2',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'jQuery'],
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: 'database',
      filterGroup: 'Databases',
      accent: 'cyan',
      bentoSpanClass: 'lg:col-span-2',
      skills: ['SQL Server', 'PostgreSQL', 'Redis', 'Qdrant'],
    },
    {
      id: 'tools-devops',
      title: 'Tools & DevOps',
      icon: 'devops',
      filterGroup: 'Tools & DevOps',
      accent: 'violet',
      bentoSpanClass: 'lg:col-span-4',
      skills: [
        'Git',
        'GitHub',
        'Docker',
        'Kubernetes',
        'JWT Authentication',
        'Stripe Payment',
        'CI/CD',
      ],
    },
    {
      id: 'fundamentals',
      title: 'Fundamentals',
      icon: 'graph',
      filterGroup: 'Fundamentals & Architecture',
      accent: 'emerald',
      bentoSpanClass: 'lg:col-span-3',
      skills: ['Data Structures', 'Algorithms', 'OOP', 'SOLID', 'Design Patterns'],
    },
    {
      id: 'architecture',
      title: 'Architecture',
      icon: 'cpu',
      filterGroup: 'Fundamentals & Architecture',
      accent: 'violet',
      bentoSpanClass: 'md:col-span-2 lg:col-span-3',
      skills: ['Microservices', 'System Design', 'Clean Code', 'Unit Testing', 'SDLC', 'Agile'],
    },
  ]);

  protected readonly filteredCategories = computed(() => {
    const active = this.selectedTab();
    const list = this.categories();
    if (active === 'All') {
      return list;
    }
    return list.filter((group) => group.filterGroup === active);
  });

  protected readonly gridLayoutClass = computed(() => {
    if (this.selectedTab() === 'All') {
      return 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6';
    }
    if (this.filteredCategories().length === 1) {
      return 'mx-auto grid max-w-4xl grid-cols-1 gap-5';
    }
    return 'mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2';
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.positionActivePill(false);

      this.ngZone.runOutsideAngular(() => {
        let resizeRaf: number | null = null;
        const onResize = () => {
          if (resizeRaf === null) {
            resizeRaf = window.requestAnimationFrame(() => {
              resizeRaf = null;
              this.positionActivePill(false);
            });
          }
        };

        window.addEventListener('resize', onResize, { passive: true });
        this.destroyRef.onDestroy(() => {
          window.removeEventListener('resize', onResize);
          if (resizeRaf !== null) {
            window.cancelAnimationFrame(resizeRaf);
          }
        });
      });
    });
  }

  protected selectTab(tab: SkillFilterTab): void {
    if (this.selectedTab() === tab) {
      return;
    }
    this.selectedTab.set(tab);
    this.transitionVersion.update((v) => v + 1);
    this.positionActivePill(true);
  }

  protected trackCategoryKey(id: string): string {
    return `${this.transitionVersion()}-${id}`;
  }

  protected formatCount(count: number): string {
    return String(count).padStart(2, '0');
  }

  protected countFor(tab: SkillFilterTab): number {
    const list = this.categories();
    if (tab === 'All') {
      return list.reduce((sum, group) => sum + group.skills.length, 0);
    }
    return list
      .filter((group) => group.filterGroup === tab)
      .reduce((sum, group) => sum + group.skills.length, 0);
  }

  protected cardSpanClass(group: SkillCategory): string {
    return this.selectedTab() === 'All' ? group.bentoSpanClass : '';
  }

  protected rowStaggerDelay(index: number): number {
    // Exact column index per row in the 3-col Bento Grid (Row 1: 0,1,2 | Row 2: 0,1 | Row 3: 0,1)
    const colInRow = index < 3 ? index : (index - 3) % 2;
    return colInRow * 80;
  }

  private positionActivePill(animate: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const pillRef = this.activePillEl();
    if (!pillRef) {
      return;
    }

    const activeIdx = this.tabs.indexOf(this.selectedTab());
    const activeBtn = this.tabButtons()[activeIdx]?.nativeElement;
    if (!activeBtn) {
      return;
    }

    const pill = pillRef.nativeElement;
    this.ngZone.runOutsideAngular(() => {
      window.requestAnimationFrame(() => {
        if (!animate) {
          pill.classList.add('no-transition');
        } else {
          pill.classList.remove('no-transition');
        }

        pill.style.setProperty('--pill-x', `${activeBtn.offsetLeft}px`);
        pill.style.setProperty('--pill-y', `${activeBtn.offsetTop}px`);
        pill.style.setProperty('--pill-w', `${activeBtn.offsetWidth}px`);
        pill.style.setProperty('--pill-h', `${activeBtn.offsetHeight}px`);
        pill.classList.add('is-ready');

        if (!animate) {
          window.requestAnimationFrame(() => pill.classList.remove('no-transition'));
        }
      });
    });
  }
}
