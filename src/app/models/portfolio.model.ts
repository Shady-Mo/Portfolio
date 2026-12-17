export type AccentTone = 'violet' | 'cyan' | 'emerald';

export type SkillFilterTab =
  | 'All'
  | 'Languages'
  | 'Backend'
  | 'Frontend'
  | 'Databases'
  | 'Tools & DevOps'
  | 'Fundamentals & Architecture';

export type SkillGroupFilter = Exclude<SkillFilterTab, 'All'>;

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly sectionId: string;
}

export interface HeroAction {
  readonly label: string;
  readonly href: string;
  readonly variant: 'primary' | 'secondary';
  readonly external?: boolean;
  readonly icon?: 'arrow' | 'mail';
}

export interface HeroContent {
  readonly badge: string;
  readonly headline: string;
  readonly subtitle: string;
  readonly baseImageUrl: string;
  readonly revealImageUrl: string;
  readonly actions: readonly HeroAction[];
}

export interface SummaryMetric {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly accent: AccentTone;
}

export interface EducationItem {
  readonly id: string;
  readonly institution: string;
  readonly faculty?: string;
  readonly monogram?: string;
  readonly iconType: 'monogram' | 'academic';
  readonly location: string;
  readonly period: string;
  readonly degree: string;
  readonly focusSummary?: string;
  readonly gpa?: string;
  readonly projectTitle: string;
  readonly projectTag: string;
  readonly projectSummary: string;
  readonly projectGrade?: string;
  readonly accent: AccentTone;
}

export type SkillIconName =
  | 'terminal'
  | 'server'
  | 'layout'
  | 'database'
  | 'devops'
  | 'graph'
  | 'cpu';

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly icon: SkillIconName;
  readonly filterGroup: SkillGroupFilter;
  readonly accent: AccentTone;
  readonly skills: readonly string[];
  readonly bentoSpanClass: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly monogram: string;
  readonly role: string;
  readonly location: string;
  readonly period: string;
  readonly metrics: readonly string[];
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly accent: AccentTone;
}

export type ProjectIconName = 'code' | 'globe' | 'layers' | 'cart' | 'users';

export interface ResumeProject {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly problem: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly accent: AccentTone;
  readonly icon: ProjectIconName;
  readonly featured?: boolean;
  readonly githubUrl: string;
  readonly secondaryGithubUrl?: string;
  readonly secondaryGithubLabel?: string;
  readonly liveDemoUrl?: string;
}

export interface HonorAchievement {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly accent: AccentTone;
  readonly linkLabel?: string;
  readonly href?: string;
  readonly monoDescription?: boolean;
}

export interface LanguageItem {
  readonly name: string;
  readonly level: string;
  readonly proficiencyPercent: number;
  readonly accent: AccentTone;
}

export interface SocialLink {
  readonly id: 'github' | 'linkedin' | 'codeforces';
  readonly label: string;
  readonly handle: string;
  readonly href: string;
}
