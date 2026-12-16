import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EducationComponent } from './components/education/education.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { RecognitionComponent } from './components/recognition/recognition.component';
import { SkillsComponent } from './components/skills/skills.component';
import { SummaryComponent } from './components/summary/summary.component';
import { CursorSpotlightDirective } from './directives/cursor-spotlight.directive';
import { ResumeDownloadService } from './services/resume-download.service';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CursorSpotlightDirective,
    NavbarComponent,
    HeroComponent,
    SummaryComponent,
    EducationComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    RecognitionComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly resume = inject(ResumeDownloadService);
}
