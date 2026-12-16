import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  Renderer2,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

export type SpotlightMode = 'card' | 'global' | '';

/**
 * 60fps GPU-accelerated cursor-following radial spotlight directive.
 * Runs strictly inside NgZone.runOutsideAngular() with requestAnimationFrame(),
 * updating --mouse-x and --mouse-y directly on the DOM element with zero Angular CD ticks.
 * Automatically disabled on touch/mobile devices and when prefers-reduced-motion is enabled.
 */
@Directive({
  selector: '[appCursorSpotlight]',
  standalone: true,
})
export class CursorSpotlightDirective {
  readonly mode = input<SpotlightMode>('card', { alias: 'appCursorSpotlight' });

  private readonly elRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches
      ) {
        return;
      }

      if (this.mode() === 'global') {
        this.initGlobalHalo();
      } else {
        this.initCardSpotlight();
      }
    });
  }

  private initCardSpotlight(): void {
    const el = this.elRef.nativeElement;
    this.renderer.addClass(el, 'cursor-spotlight-card');

    this.ngZone.runOutsideAngular(() => {
      let rect: DOMRect | null = null;
      let rectDirty = false;
      let rafId: number | null = null;
      let scrollRafId: number | null = null;
      let pointerX = 0;
      let pointerY = 0;
      let isHovering = false;

      const renderSpotlight = () => {
        rafId = null;
        if (!isHovering) {
          return;
        }
        if (rectDirty || !rect) {
          rect = el.getBoundingClientRect();
          rectDirty = false;
        }
        const x = pointerX - rect.left;
        const y = pointerY - rect.top;
        el.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
        el.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
      };

      const onMouseEnter = (event: MouseEvent) => {
        isHovering = true;
        rect = el.getBoundingClientRect();
        rectDirty = false;
        pointerX = event.clientX;
        pointerY = event.clientY;
        this.renderer.addClass(el, 'is-spotlight-hover');
        if (rafId === null) {
          rafId = window.requestAnimationFrame(renderSpotlight);
        }
      };

      const onMouseMove = (event: MouseEvent) => {
        if (!isHovering) {
          return;
        }
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(renderSpotlight);
        }
      };

      const onMouseLeave = () => {
        isHovering = false;
        rect = null;
        rectDirty = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        this.renderer.removeClass(el, 'is-spotlight-hover');
      };

      const onViewportChange = () => {
        if (isHovering && scrollRafId === null) {
          scrollRafId = window.requestAnimationFrame(() => {
            scrollRafId = null;
            rectDirty = true;
          });
        }
      };

      el.addEventListener('mouseenter', onMouseEnter, { passive: true });
      el.addEventListener('mousemove', onMouseMove, { passive: true });
      el.addEventListener('mouseleave', onMouseLeave, { passive: true });
      window.addEventListener('scroll', onViewportChange, { passive: true });
      window.addEventListener('resize', onViewportChange, { passive: true });

      this.destroyRef.onDestroy(() => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mousemove', onMouseMove);
        el.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('scroll', onViewportChange);
        window.removeEventListener('resize', onViewportChange);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
        if (scrollRafId !== null) {
          window.cancelAnimationFrame(scrollRafId);
        }
      });
    });
  }

  private initGlobalHalo(): void {
    const el = this.elRef.nativeElement;

    this.ngZone.runOutsideAngular(() => {
      let targetX = -450;
      let targetY = -450;
      let currentX = targetX;
      let currentY = targetY;
      let rafId: number | null = null;
      let isActive = false;

      const writePosition = (x: number, y: number) => {
        el.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
        el.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
      };

      const tick = () => {
        rafId = null;
        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (dx * dx + dy * dy < 0.25) {
          currentX = targetX;
          currentY = targetY;
          writePosition(currentX, currentY);
          return;
        }

        // Silky GPU trailing motion behind cursor
        currentX += dx * 0.14;
        currentY += dy * 0.14;
        writePosition(currentX, currentY);
        rafId = window.requestAnimationFrame(tick);
      };

      const onMouseMove = (event: MouseEvent) => {
        targetX = event.clientX;
        targetY = event.clientY;

        if (!isActive) {
          isActive = true;
          currentX = targetX;
          currentY = targetY;
          writePosition(currentX, currentY);
          this.renderer.addClass(el, 'is-active');
          return;
        }

        if (rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const onMouseLeave = () => {
        if (isActive) {
          isActive = false;
          this.renderer.removeClass(el, 'is-active');
        }
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onMouseLeave, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('mousemove', onMouseMove);
        document.documentElement.removeEventListener('mouseleave', onMouseLeave);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      });
    });
  }
}
