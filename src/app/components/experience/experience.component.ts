import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { ExperienceItem } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  protected readonly experiences = signal<readonly ExperienceItem[]>([
    {
      id: 'afterquery-experts',
      company: 'AfterQuery Experts',
      monogram: 'AQ',
      role: 'AI Training Data Contributor',
      location: 'Remote, USA',
      period: '04/2025 – 09/2025',
      metrics: ['Freelance AI Evaluation', 'Algorithmic Challenges', 'High-Precision QA'],
      highlights: [
        'Freelance role focused on training and improving AI models through high-quality algorithmic problem-solving tasks.',
        'Created diverse coding challenges and completed complex tasks with precision to enhance AI model performance and reliability.',
      ],
      tags: ['AI Model Training', 'Problem Design', 'Algorithms', 'Code Evaluation'],
      accent: 'violet',
    },
    {
      id: 'shipd',
      company: 'Shipd',
      monogram: 'SH',
      role: 'AI Model Trainer | Problem Solving Specialist',
      location: 'Remote, USA',
      period: '06/2024 – 12/2024',
      metrics: ['Problem Authoring', 'Algorithmic Benchmarking', 'LLM Training Data'],
      highlights: [
        'Contributed to training and improving AI models by creating high-quality problem-solving tasks and completing complex challenges with accuracy.',
        'Generated new problems, solved diverse tasks, and provided detailed solutions to enhance model training data quality.',
      ],
      tags: ['Problem Solving', 'Test Generation', 'Detailed Solutions', 'LLM Coding Data'],
      accent: 'emerald',
    },
    {
      id: 'scale-ai',
      company: 'Scale AI',
      monogram: 'SC',
      role: 'Competitive Programming AI Trainer',
      location: 'Remote, USA',
      period: '07/2023 – 10/2023',
      metrics: ['80+ Problems Solved', 'Graph / Segment Tree / DP', 'LLM Reasoning Dataset'],
      highlights: [
        'Solved 80+ algorithmic and data-structure coding problems for a generative AI training dataset.',
        'Implemented the solutions in Python across graph, segment tree, and DP problems.',
        'Wrote the reasoning and a step-by-step explanation of the algorithm and code behind each of those 80+ solutions.',
        "Delivered the solutions and explanations as a dataset for improving the models' coding and reasoning.",
      ],
      tags: ['Python', 'Graph Algorithms', 'Segment Trees', 'Dynamic Programming', 'AI Reasoning Traces'],
      accent: 'cyan',
    },
  ]);

  protected readonly selectedId = signal<string>('afterquery-experts');

  protected readonly selectedExperience = computed(
    () => this.experiences().find((exp) => exp.id === this.selectedId()) ?? this.experiences()[0],
  );

  protected selectExperience(id: string): void {
    this.selectedId.set(id);
  }

  protected formatStep(idx: number): string {
    return String(idx + 1).padStart(2, '0');
  }
}
