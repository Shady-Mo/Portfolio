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

/**
 * 60fps GPU-composited 3D micro-tilt directive.
 * Runs all pointer listeners outside NgZone, throttles DOM writes via requestAnimationFrame,
 * and mutates CSS custom properties (--rx, --ry, --x, --y) directly with zero Angular CD ticks.
 */
@Directive({
  selector: '[appTilt3d]',
  standalone: true,
})
export class Tilt3dDirective {
  readonly maxTilt = input<number>(5);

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

      this.initTilt();
    });
  }

  private initTilt(): void {
    const el = this.elRef.nativeElement;
    this.renderer.addClass(el, 'tilt-3d-surface');

    this.ngZone.runOutsideAngular(() => {
      let rect: DOMRect | null = null;
      let rectDirty = false;
      let rafId: number | null = null;
      let scrollRafId: number | null = null;
      let pendingX = 0;
      let pendingY = 0;
      let isHovering = false;

      const applyTilt = () => {
        rafId = null;
        if (!isHovering) {
          return;
        }
        if (rectDirty || !rect) {
          rect = el.getBoundingClientRect();
          rectDirty = false;
        }
        if (rect.width === 0 || rect.height === 0) {
          return;
        }

        const relX = pendingX - rect.left;
        const relY = pendingY - rect.top;
        const normX = Math.max(-1, Math.min(1, (relX / rect.width) * 2 - 1));
        const normY = Math.max(-1, Math.min(1, (relY / rect.height) * 2 - 1));
        const limit = this.maxTilt();

        const rx = (-normY * limit).toFixed(2);
        const ry = (normX * limit).toFixed(2);

        el.style.setProperty('--rx', `${rx}deg`);
        el.style.setProperty('--ry', `${ry}deg`);
        el.style.setProperty('--x', `${relX.toFixed(1)}px`);
        el.style.setProperty('--y', `${relY.toFixed(1)}px`);
      };

      const onMouseEnter = (event: MouseEvent) => {
        isHovering = true;
        rect = el.getBoundingClientRect();
        rectDirty = false;
        pendingX = event.clientX;
        pendingY = event.clientY;
        this.renderer.addClass(el, 'is-tilting');
        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyTilt);
        }
      };

      const onMouseMove = (event: MouseEvent) => {
        if (!isHovering) {
          return;
        }
        pendingX = event.clientX;
        pendingY = event.clientY;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyTilt);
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
        this.renderer.removeClass(el, 'is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      };

      const onScrollOrResize = () => {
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
      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize, { passive: true });

      this.destroyRef.onDestroy(() => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mousemove', onMouseMove);
        el.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
        if (scrollRafId !== null) {
          window.cancelAnimationFrame(scrollRafId);
        }
      });
    });
  }
}
