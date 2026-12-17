import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { HonorAchievement, LanguageItem } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-recognition',
  standalone: true,
  imports: [Tilt3dDirective, CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './recognition.component.html',
  styleUrl: './recognition.component.css',
})
export class RecognitionComponent {
  protected readonly honors = signal<readonly HonorAchievement[]>([
    {
      id: 'ecpc',
      title: 'ECPC Finalist (4 times)',
      description: 'Egyptian Collegiate Programming Contest (National Finalist across 4 seasons).',
      accent: 'emerald',
      linkLabel: 'ICPC ID',
      href: 'https://icpc.global/ICPCID/D0LK8JS7LZ3B',
    },
    {
      id: 'codeforces',
      title: 'Codeforces Expert',
      description: 'Competitive programming handle Shady_Mo — algorithmic problem solving & rated rounds.',
      accent: 'cyan',
      linkLabel: 'Shady_Mo',
      href: 'https://codeforces.com/profile/Shady_Mo',
    },
    {
      id: 'delta-code-champs',
      title: 'Delta Code Champs — 1st Place',
      description: 'Problem Solving Competition across ITI Tanta, Mansoura & Menoufia.',
      accent: 'cyan',
      linkLabel: 'Certificate',
      href: 'https://drive.google.com/drive/folders/10uZ2Jzzoz6cyGGucP6jvkJMI-5NHylxI',
    },
    {
      id: 'hackerrank',
      title: 'HackerRank Certified',
      description: 'Verified Problem Solving & Algorithms Certification.',
      accent: 'emerald',
      linkLabel: 'Verify',
      href: 'https://www.hackerrank.com/certificates/71f8fe17f4b0',
    },
  ]);

  protected readonly languages = signal<readonly LanguageItem[]>([
    {
      name: 'Arabic',
      level: 'Native Speaker',
      proficiencyPercent: 100,
      accent: 'emerald',
    },
    {
      name: 'English',
      level: 'Professional Proficiency',
      proficiencyPercent: 85,
      accent: 'cyan',
    },
  ]);
}
