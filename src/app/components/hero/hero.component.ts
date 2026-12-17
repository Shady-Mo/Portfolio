import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  Renderer2,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { HeroContent } from '../../models/portfolio.model';
import { ResumeDownloadService } from '../../services/resume-download.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  private readonly ngZone = inject(NgZone);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly resume = inject(ResumeDownloadService);

  private readonly heroStage = viewChild.required<ElementRef<HTMLElement>>('heroStage');

  protected readonly hero = signal<HeroContent>({
    badge: 'CODEFORCES EXPERT • 4X ECPC FINALIST • ITI 9-MONTH PD GRADUATE',
    headline: 'Shady Mohamed Elsayed',
    subtitle:
      'Full-Stack Software Engineer building scalable .NET, ASP.NET Core, SQL Server & Angular systems with the algorithmic precision of a competitive programmer.',
    baseImageUrl: '/images/hero-base.webp',
    revealImageUrl: '/images/hero-reveal.webp',
    actions: [
      {
        label: 'View Projects',
        href: '#projects',
        variant: 'primary',
        icon: 'arrow',
      },
      {
        label: 'Contact Me',
        href: '#contact',
        variant: 'secondary',
        icon: 'mail',
      },
    ],
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.initSpotlightTracker();
    });
  }

  private initSpotlightTracker(): void {
    const stageEl = this.heroStage().nativeElement;

    this.ngZone.runOutsideAngular(() => {
      let bounds = stageEl.getBoundingClientRect();
      let boundsDirty = false;
      let isHeroInView = true;
      let isActive = false;
      let isAcceptedZone = false;

      let targetX = bounds.width * 0.78;
      let targetY = bounds.height * 0.48;
      let currentX = targetX;
      let currentY = targetY;
      let rafId: number | null = null;
      let scrollRafId: number | null = null;

      const writeCoords = (x: number, y: number) => {
        stageEl.style.setProperty('--x', `${x.toFixed(1)}px`);
        stageEl.style.setProperty('--y', `${y.toFixed(1)}px`);
      };

      const setSpotlightState = (active: boolean) => {
        if (active === isActive) {
          return;
        }
        isActive = active;
        if (active) {
          this.renderer.addClass(stageEl, 'is-spotlight-active');
        } else {
          this.renderer.removeClass(stageEl, 'is-spotlight-active');
        }
      };

      const setAcceptedState = (accepted: boolean) => {
        if (accepted === isAcceptedZone) {
          return;
        }
        isAcceptedZone = accepted;
        if (accepted) {
          this.renderer.addClass(stageEl, 'is-solution-accepted');
        } else {
          this.renderer.removeClass(stageEl, 'is-solution-accepted');
        }
      };

      const cancelAnimation = () => {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      };

      const ensureFreshBounds = () => {
        if (boundsDirty) {
          bounds = stageEl.getBoundingClientRect();
          boundsDirty = false;
        }
      };

      const tick = () => {
        rafId = null;
        if (!isHeroInView || !isActive) {
          return;
        }

        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (dx * dx + dy * dy < 0.25) {
          currentX = targetX;
          currentY = targetY;
          writeCoords(currentX, currentY);
          return;
        }

        currentX += dx * 0.28;
        currentY += dy * 0.28;
        writeCoords(currentX, currentY);
        rafId = window.requestAnimationFrame(tick);
      };

      const scheduleTick = () => {
        if (rafId === null && isHeroInView) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const onMouseEnter = (event: MouseEvent) => {
        if (!isHeroInView) {
          return;
        }
        bounds = stageEl.getBoundingClientRect();
        boundsDirty = false;
        targetX = event.clientX - bounds.left;
        targetY = event.clientY - bounds.top;
        currentX = targetX;
        currentY = targetY;

        writeCoords(currentX, currentY);
        setSpotlightState(true);
        setAcceptedState(targetX >= bounds.width * 0.52);
      };

      const onMouseMove = (event: MouseEvent) => {
        if (!isHeroInView) {
          return;
        }
        ensureFreshBounds();
        targetX = event.clientX - bounds.left;
        targetY = event.clientY - bounds.top;

        if (!isActive) {
          currentX = targetX;
          currentY = targetY;
          writeCoords(currentX, currentY);
          setSpotlightState(true);
        } else {
          scheduleTick();
        }

        setAcceptedState(targetX >= bounds.width * 0.52);
      };

      const onMouseLeave = () => {
        cancelAnimation();
        setSpotlightState(false);
        setAcceptedState(false);
      };

      const onScrollOrResize = () => {
        if (!isHeroInView) {
          boundsDirty = true;
          return;
        }
        if (scrollRafId === null) {
          scrollRafId = window.requestAnimationFrame(() => {
            scrollRafId = null;
            boundsDirty = true;
          });
        }
      };

      // Pause all hero spotlight math & compositing when scrolled out of the viewport
      let visibilityObserver: IntersectionObserver | null = null;
      if (typeof IntersectionObserver !== 'undefined') {
        visibilityObserver = new IntersectionObserver(
          (entries) => {
            const visible = entries[0]?.isIntersecting ?? true;
            isHeroInView = visible;
            if (!visible) {
              cancelAnimation();
              setSpotlightState(false);
              setAcceptedState(false);
              this.renderer.addClass(stageEl, 'is-offscreen');
            } else {
              boundsDirty = true;
              this.renderer.removeClass(stageEl, 'is-offscreen');
            }
          },
          { threshold: 0 },
        );
        visibilityObserver.observe(stageEl);
      }

      writeCoords(currentX, currentY);

      stageEl.addEventListener('mouseenter', onMouseEnter, { passive: true });
      stageEl.addEventListener('mousemove', onMouseMove, { passive: true });
      stageEl.addEventListener('mouseleave', onMouseLeave, { passive: true });
      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize, { passive: true });

      this.destroyRef.onDestroy(() => {
        stageEl.removeEventListener('mouseenter', onMouseEnter);
        stageEl.removeEventListener('mousemove', onMouseMove);
        stageEl.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        visibilityObserver?.disconnect();
        cancelAnimation();
        if (scrollRafId !== null) {
          window.cancelAnimationFrame(scrollRafId);
        }
      });
    });
  }
}
