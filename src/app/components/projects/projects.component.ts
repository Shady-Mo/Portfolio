import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { ResumeProject } from '../../models/portfolio.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [Tilt3dDirective, CursorSpotlightDirective, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  protected readonly projects = signal<readonly ResumeProject[]>([
    {
      id: 'pharmalink',
      title: 'PharmaLink',
      subtitle: 'Smart Pharmacy, Healthcare & Supply Chain Platform',
      githubUrl: 'https://github.com/Shady-Mo/PharmaLink',
      repoLabel: 'Shady-Mo/PharmaLink',
      flagship: true,
      stack: [
        'ASP.NET Core Web API',
        'EF Core',
        'Angular',
        'SQL Server',
        'Redis',
        'Qdrant',
        'Semantic Kernel',
        'RAG',
        'CI/CD',
      ],
      bullets: [
        'Engineered TSP and OSRM order splitting across 6-branch clusters, reaching 100% prescription fulfillment.',
        'Automated prescription auditing with a 3-plugin Semantic Kernel agent and 3,072-dimension Qdrant RAG.',
        'Enforced 7-role access control with SignalR, Hangfire, and Redis, cutting redundant inventory reads.',
      ],
      accent: 'violet',
    },
    {
      id: 'tourism-booking-system',
      title: 'Tourism Booking System',
      subtitle: 'Full-Stack Booking, Payments & Role-Gated Platform',
      githubUrl: 'https://github.com/Shady-Mo/MVC-Project',
      repoLabel: 'Shady-Mo/MVC-Project',
      stack: [
        'ASP.NET Core MVC',
        'EF Core',
        'SQL Server',
        'Identity',
        'Stripe API',
        'Google OAuth 2.0',
        'Output Caching',
      ],
      bullets: [
        'Delivered the booking platform with 3 output-cache policies (30/30/10 min) cutting redundant queries.',
        'Automated payment confirmation with Stripe Checkout across 3 payment states and role-based access.',
        'Added dashboards for sellers and admins with role-gated user management, account bans, and statistics.',
      ],
      accent: 'cyan',
    },
    {
      id: 'ecommerce-microservices',
      title: 'ECommerce Microservices',
      subtitle: 'Distributed .NET 10 gRPC & Protobuf Architecture',
      githubUrl: 'https://github.com/Shady-Mo/gRPC-demo',
      repoLabel: 'Shady-Mo/gRPC-demo',
      stack: [
        '.NET 10',
        'gRPC',
        'Microservices',
        'Protocol Buffers',
        'REST API',
        'OpenAPI/Swagger',
        'CORS',
      ],
      bullets: [
        'Architected a distributed .NET 10 backend spanning OrderService gateway, InventoryService, and PaymentService.',
        'Implemented binary gRPC inter-service communication with Protocol Buffers serialization and server reflection support.',
        'Enabled gRPC-JSON transcoding for hybrid REST/gRPC endpoints alongside OpenAPI/Swagger documentation and CORS.',
      ],
      accent: 'emerald',
    },
    {
      id: 'virtual-ecommerce',
      title: 'Virtual E-Commerce',
      subtitle: 'B.Sc. Graduation Project — AI Virtual Try-On Platform (Grade: Excellent)',
      githubUrl: 'https://github.com/Shady-Mo/E-Commerce',
      repoLabel: 'Shady-Mo/E-Commerce',
      stack: ['ASP.NET Core', 'Entity Framework', 'SQL Server', 'JWT', 'RESTful APIs'],
      bullets: [
        'Built a B.Sc. graduation e-commerce platform integrating AI-driven virtual try-on for clothing visualization.',
        'Engineered a scalable ASP.NET Core & Entity Framework RESTful backend backed by SQL Server persistence.',
        'Implemented JWT authentication, shopping cart workflows, order management, customer feedback, and favorites.',
      ],
      accent: 'violet',
    },
    {
      id: 'hr-management-system',
      title: 'HR Management System',
      subtitle: 'Web-Based Enterprise HRMS & Payroll Processing',
      githubUrl: 'https://github.com/Shady-Mo/HRMS-DEPI',
      repoLabel: 'Shady-Mo/HRMS-DEPI',
      stack: ['ASP.NET MVC', 'Entity Framework', 'Stripe', 'JavaScript', 'Razor Views'],
      bullets: [
        'Built a multi-module ASP.NET MVC & Entity Framework web application to streamline enterprise HR workflows.',
        'Implemented secure authentication, role-based authorization, and responsive Razor Views across modules.',
        'Integrated automated Stripe payment processing for streamlined employee payroll disbursements.',
      ],
      accent: 'cyan',
    },
    {
      id: 'tiny-language-compiler',
      title: 'Tiny Language Compiler',
      subtitle: 'Lexical & Syntax Analyzer with Interactive GUI',
      githubUrl: 'https://github.com/Shady-Mo/Tiny-language',
      repoLabel: 'Shady-Mo/Tiny-language',
      stack: ['C++/CLI', 'Windows Forms', 'Compiler Design', 'Lexical Analysis', 'Parsing'],
      bullets: [
        'Implemented lexical and syntax analysis in C++/CLI for a custom imperative programming language.',
        'Supported variable declarations, conditional statements, loops, and structured syntax error reporting.',
        'Built an interactive Windows Forms GUI for live code tokenization, parsing inspection, and diagnostics.',
      ],
      accent: 'emerald',
    },
    {
      id: 'minimal-goods',
      title: 'Minimal Goods',
      subtitle: 'Interactive GSAP Scroll-Triggered Landing Page',
      githubUrl: 'https://github.com/Shady-Mo/MinimalGoods',
      repoLabel: 'Shady-Mo/MinimalGoods',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'BEM Methodology'],
      bullets: [
        'Crafted an interactive product landing page engineered around smooth GSAP scroll-triggered animations.',
        'Structured scalable, modular CSS3 following the BEM methodology for clean and maintainable styling.',
        'Delivered responsive cross-device layouts with lightweight vanilla JavaScript and live GitHub Pages deployment.',
      ],
      accent: 'violet',
    },
  ]);

  protected formatIndex(idx: number): string {
    return String(idx + 1).padStart(2, '0');
  }
}
