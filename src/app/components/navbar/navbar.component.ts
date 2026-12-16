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
  viewChildren,
} from '@angular/core';
import { NavItem } from '../../models/portfolio.model';
import { ResumeDownloadService } from '../../services/resume-download.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly ngZone = inject(NgZone);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly resume = inject(ResumeDownloadService);

  private readonly headerEl = viewChild.required<ElementRef<HTMLElement>>('headerRoot');
  private readonly navShell = viewChild.required<ElementRef<HTMLElement>>('navShell');
  private readonly activeIndicator = viewChild<ElementRef<HTMLElement>>('navActivePill');
  private readonly desktopLinks = viewChildren<ElementRef<HTMLAnchorElement>>('desktopLink');

  protected readonly navItems = signal<readonly NavItem[]>([
    { label: 'Summary', href: '#summary', sectionId: 'summary' },
    { label: 'Education', href: '#education', sectionId: 'education' },
    { label: 'Skills', href: '#skills', sectionId: 'skills' },
    { label: 'Experience', href: '#experience', sectionId: 'experience' },
    { label: 'Projects', href: '#projects', sectionId: 'projects' },
    { label: 'Honors', href: '#honors', sectionId: 'honors' },
  ]);

  protected readonly activeSection = signal<string | null>(null);
  protected readonly mobileMenuOpen = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.initScrollTracking();
      this.initSectionObserver();
      this.initOutsideCloseListeners();
    });
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected scrollToTop(event: Event): void {
    event.preventDefault();
    this.closeMobileMenu();
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  private initScrollTracking(): void {
    const navEl = this.navShell().nativeElement;

    this.ngZone.runOutsideAngular(() => {
      let lastScrolled = false;
      let rafId: number | null = null;
      let resizeRafId: number | null = null;

      const updateScrollState = () => {
        rafId = null;
        const nextScrolled = window.scrollY > 24;
        if (nextScrolled !== lastScrolled) {
          lastScrolled = nextScrolled;
          if (nextScrolled) {
            this.renderer.addClass(navEl, 'navbar-scrolled');
          } else {
            this.renderer.removeClass(navEl, 'navbar-scrolled');
          }
        }
        if (window.scrollY < 160 && this.activeSection() !== null) {
          this.ngZone.run(() => this.activeSection.set(null));
          this.syncActiveIndicator(null);
        }
      };

      const onScroll = () => {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(updateScrollState);
        }
      };

      const onResize = () => {
        if (resizeRafId === null) {
          resizeRafId = window.requestAnimationFrame(() => {
            resizeRafId = null;
            this.syncActiveIndicator(this.activeSection());
            if (window.innerWidth >= 768 && this.mobileMenuOpen()) {
              this.ngZone.run(() => this.mobileMenuOpen.set(false));
            }
          });
        }
      };

      updateScrollState();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
        if (resizeRafId !== null) {
          window.cancelAnimationFrame(resizeRafId);
        }
      });
    });
  }

  private initSectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      const sectionIds = this.navItems().map((item) => item.sectionId);
      const visibleRatios = new Map<string, number>();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              visibleRatios.set(entry.target.id, entry.intersectionRatio);
            } else {
              visibleRatios.delete(entry.target.id);
            }
          }

          let bestId: string | null = null;
          let bestRatio = 0;
          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }

          if (bestId !== this.activeSection()) {
            this.ngZone.run(() => this.activeSection.set(bestId));
            this.syncActiveIndicator(bestId);
          }
        },
        {
          rootMargin: '-22% 0px -55% 0px',
          threshold: [0.05, 0.25, 0.5, 0.75],
        },
      );

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
        }
      }

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private initOutsideCloseListeners(): void {
    const header = this.headerEl().nativeElement;

    this.ngZone.runOutsideAngular(() => {
      const onPointerDown = (event: PointerEvent) => {
        if (!this.mobileMenuOpen()) {
          return;
        }
        const target = event.target as Node | null;
        if (target && !header.contains(target)) {
          this.ngZone.run(() => this.mobileMenuOpen.set(false));
        }
      };

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && this.mobileMenuOpen()) {
          this.ngZone.run(() => this.mobileMenuOpen.set(false));
        }
      };

      document.addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('keydown', onKeyDown);

      this.destroyRef.onDestroy(() => {
        document.removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('keydown', onKeyDown);
      });
    });
  }

  private syncActiveIndicator(sectionId: string | null): void {
    const pillRef = this.activeIndicator();
    if (!pillRef) {
      return;
    }

    const pill = pillRef.nativeElement;
    if (!sectionId) {
      this.renderer.removeClass(pill, 'is-visible');
      return;
    }

    const idx = this.navItems().findIndex((item) => item.sectionId === sectionId);
    const linkEl = this.desktopLinks()[idx]?.nativeElement;
    if (!linkEl || linkEl.offsetWidth === 0) {
      this.renderer.removeClass(pill, 'is-visible');
      return;
    }

    const parentLi = linkEl.parentElement;
    const x = (parentLi?.offsetLeft ?? linkEl.offsetLeft) + linkEl.offsetLeft - (parentLi ? linkEl.offsetLeft : 0);
    pill.style.setProperty('--nav-x', `${x}px`);
    pill.style.setProperty('--nav-w', `${linkEl.offsetWidth}px`);
    this.renderer.addClass(pill, 'is-visible');
  }
}
