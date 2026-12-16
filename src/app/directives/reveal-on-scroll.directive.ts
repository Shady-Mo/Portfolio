import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

export type RevealVariant = 'fade-lift' | 'spine' | '';

/**
 * Single shared IntersectionObserver running completely outside NgZone.
 * Reveals every section and card once as it enters the viewport (threshold 0.08, -40px bottom margin),
 * ensures the initial hidden state paints before transitioning, and frees will-change after completion.
 */
@Injectable({ providedIn: 'root' })
export class ScrollRevealService {
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  private observer: IntersectionObserver | null = null;

  observe(element: HTMLElement, delayMs: number, variant: RevealVariant): () => void {
    if (!isPlatformBrowser(this.platformId)) {
      return () => undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-revealed');
      if (variant !== 'spine') {
        element.classList.remove('reveal-item');
      }
      return () => undefined;
    }

    // If user refreshed deep-linked below this element, reveal immediately without trapping it hidden
    const rect = element.getBoundingClientRect();
    if (rect.bottom < 0) {
      element.classList.add('is-revealed');
      if (variant !== 'spine') {
        element.classList.remove('reveal-item');
      }
      return () => undefined;
    }

    const observer = this.ensureObserver();
    element.dataset['revealDelay'] = String(delayMs);
    element.dataset['revealVariant'] = variant === 'spine' ? 'spine' : 'fade-lift';
    this.ngZone.runOutsideAngular(() => observer.observe(element));

    return () => {
      this.observer?.unobserve(element);
    };
  }

  private ensureObserver(): IntersectionObserver {
    if (this.observer) {
      return this.observer;
    }

    this.ngZone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }
            const target = entry.target as HTMLElement;
            obs.unobserve(target);

            // Trigger in next animation frame so the initial hidden frame is always painted first
            window.requestAnimationFrame(() => {
              target.classList.add('is-revealed');
            });

            const variant = target.dataset['revealVariant'];
            const delay = Number(target.dataset['revealDelay'] ?? '0');

            if (variant === 'spine') {
              window.setTimeout(() => {
                target.style.willChange = 'auto';
              }, delay + 1000);
              continue;
            }

            // Free GPU will-change & hand transform cleanly back to 3D tilt after 700ms entrance
            let cleaned = false;
            const cleanup = () => {
              if (cleaned) {
                return;
              }
              cleaned = true;
              target.classList.remove('reveal-item', 'is-revealed');
              target.style.removeProperty('--reveal-delay');
              target.removeEventListener('transitionend', onEnd);
            };

            const onEnd = (ev: TransitionEvent) => {
              if (ev.target === target && ev.propertyName === 'opacity') {
                cleanup();
              }
            };

            target.addEventListener('transitionend', onEnd, { passive: true });
            window.setTimeout(cleanup, delay + 860);
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -40px 0px',
        },
      );
    });

    return this.observer!;
  }
}

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
  host: {
    '[class.reveal-item]': '!revealDisabled() && variant() !== "spine"',
    '[class.reveal-spine]': '!revealDisabled() && variant() === "spine"',
    '[style.--reveal-delay.ms]': 'revealDisabled() ? null : revealDelay()',
  },
})
export class RevealOnScrollDirective {
  readonly variant = input<RevealVariant>('fade-lift', { alias: 'appRevealOnScroll' });
  readonly revealDelay = input<number>(0);
  readonly revealDisabled = input<boolean>(false);

  private readonly elRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly revealService = inject(ScrollRevealService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (this.revealDisabled()) {
        return;
      }
      const cleanup = this.revealService.observe(
        this.elRef.nativeElement,
        this.revealDelay(),
        this.variant(),
      );
      this.destroyRef.onDestroy(cleanup);
    });
  }
}
