import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { EducationItem } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [Tilt3dDirective, CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './education.component.html',
  styleUrl: './education.component.css',
})
export class EducationComponent {
  protected readonly education = signal<readonly EducationItem[]>([
    {
      id: 'iti',
      institution: 'Information Technology Institute (ITI)',
      monogram: 'ITI',
      iconType: 'monogram',
      location: 'Cairo, Egypt',
      period: '10/2025 – 08/2026',
      degree: '9-Month Professional Diploma in Web Development & BI-Infused CRM',
      focusSummary:
        'Intensive professional diploma covering full-stack .NET web development, modern frontend engineering, and business intelligence infused CRM solutions.',
      projectTitle: 'PharmaLink',
      projectTag: 'Healthcare & Supply Chain Platform',
      projectSummary:
        'Smart pharmacy & supply chain platform featuring TSP/OSRM multi-branch routing, Semantic Kernel + Qdrant RAG auditing, and 7-role RBAC.',
      accent: 'cyan',
    },
    {
      id: 'benha-university',
      institution: 'Benha University',
      faculty: 'Faculty of Computers and Artificial Intelligence',
      iconType: 'academic',
      location: 'Benha, Egypt',
      period: '10/2021 – 06/2025',
      degree: 'Bachelor of Computer Science',
      gpa: '3.67 / 4.00 • Very Good',
      projectTitle: 'Virtual Try-On E-Commerce System',
      projectTag: 'AI Clothing Visualization',
      projectSummary:
        'Full-stack ASP.NET Core & Angular e-commerce platform combining AI-driven virtual try-on visualization with JWT authentication and SQL Server.',
      projectGrade: 'Grade: Excellent',
      accent: 'violet',
    },
  ]);
}
