import { DestroyRef, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ResumeDownloadService {
  private readonly destroyRef = inject(DestroyRef);

  readonly resumeUrl = 'assets/Shady_Mohamed_Elsayed_Resume.pdf';
  readonly downloadFilename = 'Shady_Mohamed_Elsayed_Resume.pdf';
  readonly isDownloading = signal(false);

  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.resetTimer !== null) {
        clearTimeout(this.resetTimer);
      }
    });
  }

  notifyDownloadStarted(): void {
    this.isDownloading.set(true);
    if (this.resetTimer !== null) {
      clearTimeout(this.resetTimer);
    }
    this.resetTimer = setTimeout(() => {
      this.isDownloading.set(false);
      this.resetTimer = null;
    }, 2400);
  }
}
