import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { SocialLink } from '../../models/portfolio.model';
import { ResumeDownloadService } from '../../services/resume-download.service';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly resume = inject(ResumeDownloadService);

  protected readonly email = 'shady.mohamed7899@gmail.com';
  protected readonly phoneDisplay = '+20 114 406 9991';
  protected readonly phoneHref = 'tel:+201144069991';
  protected readonly location = 'Cairo, Egypt';
  protected readonly year = signal(new Date().getFullYear());
  protected readonly copied = signal(false);

  protected readonly socialLinks = signal<readonly SocialLink[]>([
    {
      id: 'github',
      label: 'GitHub',
      handle: '@Shady-Mo',
      href: 'https://github.com/Shady-Mo',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/shady-mohamed-swe',
      href: 'https://linkedin.com/in/shady-mohamed-swe',
    },
    {
      id: 'codeforces',
      label: 'Codeforces',
      handle: 'profile/Shady_Mo',
      href: 'https://codeforces.com/profile/Shady_Mo',
    },
  ]);

  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  protected async copyEmail(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(this.email);
        this.triggerCopiedFeedback();
        return;
      }

      // Legacy DOM selection fallback before mailto
      const textarea = document.createElement('textarea');
      textarea.value = this.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);

      if (succeeded) {
        this.triggerCopiedFeedback();
      } else {
        window.location.href = `mailto:${this.email}`;
      }
    } catch {
      window.location.href = `mailto:${this.email}`;
    }
  }

  private triggerCopiedFeedback(): void {
    this.copied.set(true);
    if (this.copyResetTimer !== null) {
      clearTimeout(this.copyResetTimer);
    }
    this.copyResetTimer = setTimeout(() => {
      this.copied.set(false);
      this.copyResetTimer = null;
    }, 2600);
  }
}
