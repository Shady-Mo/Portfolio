import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../../directives/cursor-spotlight.directive';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { ResumeProject } from '../../models/portfolio.model';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CursorSpotlightDirective, RevealOnScrollDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  protected readonly maxCollapsedTags = 4;

  protected readonly projects = signal<readonly ResumeProject[]>([
    {
      id: 'pharmalink',
      title: 'PharmaLink',
      summary:
        'Smart pharmacy network and AI order-routing platform connecting patients, pharmacies, delivery fleets, and clinical review teams.',
      problem:
        'Prescriptions containing rare or out-of-stock medications fail at single pharmacy branches, while handwritten prescriptions demand slow manual clinical auditing.',
      solution:
        'Engineered a .NET 10 & Angular healthcare platform combining spatial branch clustering, Held-Karp TSP + OSRM order splitting, and a Microsoft Semantic Kernel + Gemini AI suite.',
      highlights: [
        'Engineered multi-branch order splitting via spatial clustering, Held-Karp TSP, and OSRM shortest-path routing across 6-branch clusters for 100% prescription fulfillment',
        'Automated clinical prescription auditing with a 3-plugin Semantic Kernel agent, Gemini Vision OCR, and 3,072-dimension Qdrant vector RAG',
        'Enforced 7-role RBAC across patients, pharmacists, review teams, fleets, and admins with real-time SignalR updates and Hangfire jobs',
        'Backed the system with SQL Server Spatial (NetTopologySuite), Redis caching, and an Angular + Tailwind CSS + PrimeNG frontend on Vercel',
      ],
      stack: [
        '.NET 10',
        'ASP.NET Core',
        'Angular',
        'Tailwind CSS',
        'SQL Server Spatial',
        'Redis',
        'Qdrant',
        'Semantic Kernel',
        'OSRM',
        'Held-Karp TSP',
        'SignalR',
        'Hangfire',
      ],
      accent: 'emerald',
      icon: 'code',
      featured: true,
      githubUrl: 'https://github.com/Shady-Mo/PharmaLink',
      liveDemoUrl: 'https://pharma-link-front-end.vercel.app/',
    },
    {
      id: 'travel-monster',
      title: 'Travel Monster',
      summary:
        'Full-stack tourism and trip booking platform with Google OAuth 2.0, multi-tier output caching, Stripe Checkout, and role-gated dashboards.',
      problem:
        'High-traffic travel catalogs trigger repetitive SQL queries on popular destinations while booking workflows require reliable payment state transitions and role isolation.',
      solution:
        'Built an ASP.NET Core MVC (.NET 10) platform on EF Core and SQL Server with layered Output Caching, automated Stripe Checkout, and ASP.NET Identity RBAC.',
      highlights: [
        'Configured 3 output-cache policies (30 / 30 / 10 min) on catalog and listing routes to eliminate redundant database queries',
        'Integrated Google OAuth 2.0 sign-in, SMTP token-based password recovery, 5-attempt lockout policies, and User Secrets configuration',
        'Automated Stripe Checkout payment confirmation across 3 payment states alongside full customer booking management',
        'Delivered dedicated Seller and Admin dashboards with role-gated user management, account moderation, and operational statistics',
      ],
      stack: [
        'ASP.NET Core MVC',
        '.NET 10',
        'EF Core',
        'SQL Server',
        'Google OAuth 2.0',
        'Stripe',
        'Output Caching',
        'Bootstrap 5',
      ],
      accent: 'cyan',
      icon: 'globe',
      featured: true,
      githubUrl: 'https://github.com/Shady-Mo/MVC-Project',
    },
    {
      id: 'dotnet-microservices',
      title: '.NET Microservices Architecture',
      summary:
        'Distributed e-commerce backend built with Vertical Slice Architecture, Minimal APIs, CQRS pipelines, PostgreSQL/Marten, and binary gRPC services.',
      problem:
        'Tightly coupled monolithic commerce backends slow down independent service scaling, schema evolution, and low-latency inter-service communication.',
      solution:
        'Designed containerized .NET 10 microservices using Carter Minimal APIs, MediatR CQRS, Marten document storage on PostgreSQL, and hybrid gRPC-JSON transcoding.',
      highlights: [
        'Architected Catalog.API and Basket.API with Vertical Slice Architecture, Carter Minimal APIs, MediatR CQRS, Mapster, and FluentValidation',
        'Persisted domain documents in PostgreSQL 16 via Marten lightweight sessions with NpgSql health checks and Docker Compose orchestration',
        'Built a companion .NET 10 gRPC cluster (OrderService gateway, InventoryService, PaymentService) using Protocol Buffers and gRPC-JSON transcoding',
        'Extracted shared validation, structured logging, and global exception middleware into a reusable BuildingBlocks library',
      ],
      stack: [
        '.NET 10',
        'Vertical Slice',
        'Minimal APIs',
        'Carter',
        'MediatR CQRS',
        'PostgreSQL',
        'Marten',
        'gRPC',
        'Docker',
      ],
      accent: 'violet',
      icon: 'layers',
      featured: true,
      githubUrl: 'https://github.com/Shady-Mo/E-Commerce-Microservices',
      secondaryGithubUrl: 'https://github.com/Shady-Mo/gRPC-demo',
      secondaryGithubLabel: 'gRPC Services',
    },
    {
      id: 'virtual-ecommerce',
      title: 'Virtual E-Commerce',
      summary:
        'Full-stack B.Sc. graduation project (Grade: Excellent) combining a scalable .NET 8 Web API, JWT authentication, Angular storefront, and AI virtual try-on.',
      problem:
        'Online apparel shoppers hesitate to purchase without visualizing fit, while commerce APIs require secure stateless auth and clean service boundaries.',
      solution:
        'Developed a layered ASP.NET Core 8 Web API with EF Core, SQL Server, ASP.NET Identity + JWT Bearer auth, and an Angular client supporting AI virtual try-on.',
      highlights: [
        'Engineered a clean service-layered ASP.NET Core 8 Web API backed by Entity Framework Core and SQL Server migrations',
        'Implemented ASP.NET Identity with stateless JWT Bearer authentication, role authorization, and CORS policies for the Angular frontend',
        'Built end-to-end product catalog, shopping cart, order processing, favorites, and customer feedback endpoints with Swagger documentation',
        'Integrated AI-driven clothing visualization (Virtual Try-On) for the Benha University CS graduation project, earning a Grade of Excellent',
      ],
      stack: [
        '.NET 8 Web API',
        'EF Core',
        'Angular',
        'JWT Auth',
        'SQL Server',
        'ASP.NET Identity',
        'Swagger',
      ],
      accent: 'violet',
      icon: 'cart',
      githubUrl: 'https://github.com/Shady-Mo/E-Commerce',
      liveDemoUrl: 'https://motarek175.github.io/VEC/home',
    },
    {
      id: 'hrms-depi',
      title: 'HR Management System',
      summary:
        'Multi-module enterprise HRMS built with ASP.NET Core MVC for employee records, department workflows, leave tracking, and Stripe payroll processing.',
      problem:
        'Fragmented spreadsheets make tracking employee records, leave approvals, role permissions, and payroll runs error-prone across growing teams.',
      solution:
        'Built a modular ASP.NET Core MVC and Entity Framework application centralizing HR operations, role-based access, and automated Stripe payroll disbursements.',
      highlights: [
        'Implemented clean MVC separation across employee records, departments, leave management, and administrative reporting modules',
        'Secured internal HR views and workflows using role-based authentication and authorization policies',
        'Integrated Stripe payment workflows for streamlined payroll disbursements and transaction tracking',
        'Delivered a responsive Razor Views + JavaScript interface for streamlined day-to-day HR administration',
      ],
      stack: [
        'ASP.NET Core MVC',
        'EF Core',
        'SQL Server',
        'Stripe',
        'Razor Views',
        'JavaScript',
      ],
      accent: 'cyan',
      icon: 'users',
      githubUrl: 'https://github.com/Shady-Mo/HRMS-DEPI',
    },
  ]);

  // Multi-open accordion state — flagship project starts expanded, matching reference UX
  protected readonly expandedIds = signal<ReadonlySet<string>>(new Set(['pharmalink']));

  protected readonly totalProjects = computed(() => this.projects().length);
  protected readonly liveDemoCount = computed(
    () => this.projects().filter((project) => Boolean(project.liveDemoUrl)).length,
  );
  protected readonly featuredCount = computed(
    () => this.projects().filter((project) => Boolean(project.featured)).length,
  );

  protected isExpanded(projectId: string): boolean {
    return this.expandedIds().has(projectId);
  }

  protected toggleProject(projectId: string): void {
    this.expandedIds.update((current) => {
      const next = new Set(current);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  }

  protected formatIndex(idx: number): string {
    return String(idx + 1).padStart(2, '0');
  }
}
