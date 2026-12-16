import type { FullResume } from '@core/models/resume.model'

/**
 * Static mock data for the /resume_modern experience.
 * Swap this out (or replace the hook in ResumeModernPage) to use the real API.
 */
export const MOCK_RESUME: FullResume = {
  profile: {
    id: 'teerapon-jeamphue',
    fullName: 'Teerapon Jeamphue',
    title: 'Senior Software Engineer',
    summary:
      'Senior Software Engineer with 9+ years of experience building native iOS and Android applications for banking, fintech, digital wallets, and mobile payment products. Strong in SwiftUI, Jetpack Compose, secure app-to-app authentication, API integration, CI/CD, and end-to-end feature delivery.',
    email: 'bjteerapon@gmail.com',
    phone: '+66 957073791',
    location: 'Thailand 10540',
    resumeUrl: null,
    links: {
      linkedin: 'https://www.linkedin.com/in/teerapon-jeamphue-35749a135',
      github: 'https://github.com/TeeraBest',
      website: 'https://teerabest.github.io/resume_web/',
    },
  },

  experiences: [
    {
      id: 'exp-bbl-senior',
      company: 'Bangkok Bank (BBL)',
      position: 'Senior Software Engineer',
      location: 'Bangkok, Thailand',
      startDate: '2025-06-01',
      endDate: null,
      isCurrent: true,
      description: "Full-stack engineer and mobile Tech Domain owner for Bangkok Bank's flagship mobile banking app on iOS and Android, used by millions of customers. Takes on lead-level responsibilities across Scrum teams, from system analysis and estimation to code review and mentoring.",
      highlights: [
        'Review 12–15 pull requests a week for a 16-developer squad and other Scrum teams on the app (up to 7 teams) as mobile Tech Domain owner',
        'Run kickoff meetings that align 6–7 cross-functional teams (mobile, core banking, security, QA, UX, test automation, infrastructure) on scope, API contracts, dependencies and timeline',
        'Led code-quality reviews for a 10–15 engineer vendor team on the native mobile workstream',
        'Mentored 3 trainees over 6 months; 2 of the 3 were hired',
      ],
      technologies: [
        'SwiftUI',
        'Jetpack Compose',
        'Go',
        'C#',
        '.NET',
        'Node.js',
        'Azure DevOps',
        'Clean Architecture',
        'MVVM',
      ],
      relatedProjects: [],
      details: [
        {
          title: 'Technical leadership and mentoring',
          items: [
            'Own mobile technical direction as Tech Domain owner: author technical designs and set the coding, architecture and documentation standards used across Scrum teams',
            'Coach junior engineers day to day, helping them solve blockers and production issues so they can deliver features independently',
            'Assigned tasks to 3 trainees, reviewed their code before it went into production features, and directed their test automation work',
            'Introduced a spec-driven, AI-assisted workflow for the team, connecting GitHub Copilot coding agents to technical specifications through custom instructions and Skills',
            "Selected for the bank's High-Potential (Hi-Po) leadership program (in progress), which combines mentorship training with project management responsibility",
          ],
        },
        {
          title: 'System analysis and delivery planning',
          items: [
            'Translate business requirements into system specifications, including sequence diagrams and request/response data mapping, for 10–20 API endpoints per feature',
            'Estimate cost, timeline and delivery risk for new features, then plan the work and manage cross-team dependencies to keep delivery on schedule',
            'Planned and coordinated a platform security and runtime upgrade project; authored the project plan, milestones and RACI',
            'Coordinated a biometric SDK integration with an external vendor, aligning vendor deliverables with internal release dates',
          ],
        },
        {
          title: 'Backend, platform and mobile engineering',
          items: [
            "Build endpoints in the app's Node.js API gateway, and design and integrate Go and C#/.NET APIs in a microservices backend",
            'Own mobile features across the full SDLC in SwiftUI and Jetpack Compose, from design through release and production support',
            'Build Azure DevOps CI/CD pipelines for new services, from build and test through deployment, and write unit and integration tests',
          ],
        },
      ],
    },
    {
      id: 'exp-bbl-analyst',
      company: 'Bangkok Bank (BBL)',
      position: 'Software Engineer',
      location: 'Bangkok, Thailand',
      startDate: '2022-07-01',
      endDate: '2025-06-30',
      isCurrent: false,
      description: "Built and shipped native iOS and Android features, plus the supporting backend APIs, for Bangkok Bank's mobile banking app.",
      highlights: [
        'Developed mobile features in SwiftUI (iOS) and Jetpack Compose (Android), from design and testing through release',
        'Delivered digital wallet, App2App authentication and currency rate alert features',
        'Collaborated with backend teams, product managers and business stakeholders',
      ],
      technologies: ['SwiftUI', 'Jetpack Compose', 'Swift', 'Kotlin', 'Go', 'C#', 'Push Notifications', 'Azure DevOps'],
      relatedProjects: ['App2AppAuthen', 'Trip Space', 'Currency Rate Alert', 'Digital Wallet'],
      details: [
        {
          title: 'Features delivered',
          items: [
            'App2AppAuthen: secure app-to-app authentication using cross-app deep linking, plus mock apps to test the handoff end to end',
            'Onboarding and KYC: identity verification in the account-opening journey, using a face-scan biometric SDK',
            'Digital wallet: a wallet on iOS and Android that met regulatory compliance requirements for a national government digital payment initiative',
            'RevolvingCard: card activation and revolving-credit payments',
            'Currency rate alerts: real-time exchange-rate alerts sent by server-side push notifications',
          ],
        },
      ],
    },
    {
      id: 'exp-utac',
      company: 'UTAC',
      position: 'CIM Engineer',
      location: 'Bangkok, Thailand',
      startDate: '2020-04-01',
      endDate: '2022-03-31',
      isCurrent: false,
      description: 'Built software for a global semiconductor packaging and test services provider, connecting manufacturing equipment, data and internal web tools.',
      highlights: [
        'Reduced wafer-map conversion processing time by 30% by developing multi-job conversion software',
        'Built internal web apps with C#, .NET Core Web API and MVC, React and Angular (TypeScript)',
        'Integrated manufacturing equipment over the SECS/GEM protocol',
      ],
      technologies: ['C#', '.NET Core', 'React', 'Angular', 'TypeScript', 'SQL Server', 'MySQL', 'Oracle', 'Azure DevOps'],
      relatedProjects: [],
      details: [
        {
          title: 'Engineering',
          items: [
            'Applied C# multithreading (Task.WhenAll, Parallel.ForEach) to speed up wafer-mapping calculations',
            'Built WinForms and WebForms tools for manufacturing operations',
            'Worked across SQL Server, MySQL and Oracle databases',
          ],
        },
        {
          title: 'Delivery',
          items: [
            "Set up and ran the team's Azure DevOps project to plan work, track progress and report status",
          ],
        },
      ],
    },
    {
      id: 'exp-brinks',
      company: "Brink's Global Technology Limited",
      position: 'Web Developer',
      location: 'Bangkok, Thailand',
      startDate: '2019-02-01',
      endDate: '2020-04-30',
      isCurrent: false,
      description: 'Delivered full-stack cash-management and secure-logistics systems for a global leader in cash management and secure logistics.',
      highlights: [
        'Improved backend performance by 20% by optimizing services and tuning SQL Server stored procedures and queries',
        'Engineered C# ASP.NET MVC and RESTful API solutions',
      ],
      technologies: ['C#', 'ASP.NET MVC', 'REST API', 'Entity Framework', 'AngularJS', 'SQL Server'],
      relatedProjects: [],
      details: [
        {
          title: 'Engineering',
          items: [
            'Used Entity Framework (Code First and Database First) with AngularJS front ends',
          ],
        },
      ],
    },
    {
      id: 'exp-similan',
      company: 'Similan Technology',
      position: 'Android Developer',
      location: 'Bangkok, Thailand',
      startDate: '2017-01-01',
      endDate: '2019-02-28',
      isCurrent: false,
      description: 'Built warehouse management apps and backend services at a software consultancy for logistics and warehouse clients.',
      highlights: [
        'Built warehouse management apps in native Android and Ionic',
        'Backed them with C# ASP.NET web services and SQL Server',
      ],
      technologies: ['Android', 'Ionic', 'C#', 'ASP.NET', 'SQL Server', 'WPF'],
      relatedProjects: [],
      details: [
        {
          title: 'Engineering',
          items: [
            'Developed desktop and web tools with WPF, WinForms and ASP.NET WebForms',
          ],
        },
      ],
    },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Christ University',
      degree: 'Bachelor of Science (BSc)',
      field: 'Computer Science, Mathematics and Electronics',
      startDate: '2012-08-01',
      endDate: '2016-05-01',
      gpa: null,
      description: 'Second-class honours.',
    },
  ],

  skills: {
    categories: [
      {
        name: 'Mobile',
        skills: [
          { id: 'sk-swiftui', name: 'SwiftUI', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: 'Builds Bangkok Bank mobile banking features for iOS.' },
          { id: 'sk-compose', name: 'Jetpack Compose', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: 'Builds Bangkok Bank mobile banking features for Android.' },
          { id: 'sk-swift', name: 'Swift', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-kotlin', name: 'Kotlin', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-ios', name: 'iOS Development', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-android', name: 'Android Development', level: 'EXPERT', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-rn', name: 'React Native', level: 'INTERMEDIATE', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-flutter', name: 'Flutter', level: 'INTERMEDIATE', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-ionic', name: 'Ionic', level: 'ADVANCED', category: 'Mobile', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },
      {
        name: 'Architecture & Practices',
        skills: [
          { id: 'sk-clean', name: 'Clean Architecture', level: 'ADVANCED', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-mvvm', name: 'MVVM', level: 'ADVANCED', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-endtoend', name: 'End-to-End Solution Design', level: 'EXPERT', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: 'Owns features from requirements and technical design through production support.' },
          { id: 'sk-payments', name: 'Digital Payments & Wallets', level: 'EXPERT', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: 'Delivered a compliant digital wallet for a national government payment initiative.' },
          { id: 'sk-auth', name: 'Secure Authentication (App2App)', level: 'EXPERT', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: 'Built the App2App authentication flow for Bangkok Bank.' },
          { id: 'sk-scale', name: 'Large-Scale Mobile Systems', level: 'EXPERT', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-agile', name: 'Agile Development', level: 'ADVANCED', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-tdd', name: 'TDD', level: 'ADVANCED', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-scrum', name: 'Scrum', level: 'ADVANCED', category: 'Architecture & Practices', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },      {
        name: 'Backend / API',
        skills: [
          { id: 'sk-go', name: 'Go', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: 'Designs and integrates server-side APIs for mobile flows at Bangkok Bank.' },
          { id: 'sk-csharp', name: 'C#', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: 'Server-side APIs at Bangkok Bank; .NET MVC and REST APIs at Brink\'s.' },
          { id: 'sk-dotnet', name: '.NET / .NET Core', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: 'Web applications and APIs at UTAC and Brink\'s.' },
          { id: 'sk-node', name: 'Node.js', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-webapi', name: 'Web API', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-mvc', name: 'MVC', level: 'ADVANCED', category: 'Backend / API', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },
      {
        name: 'Frontend',
        skills: [
          { id: 'sk-angular', name: 'Angular', level: 'ADVANCED', category: 'Frontend', yearsOfExperience: null, projectsCount: null, description: 'Web applications at UTAC.' },
          { id: 'sk-angularjs', name: 'AngularJS', level: 'ADVANCED', category: 'Frontend', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-react', name: 'React', level: 'ADVANCED', category: 'Frontend', yearsOfExperience: null, projectsCount: null, description: 'Web applications at UTAC.' },
          { id: 'sk-ts', name: 'TypeScript', level: 'ADVANCED', category: 'Frontend', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-js', name: 'JavaScript', level: 'ADVANCED', category: 'Frontend', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },
      {
        name: 'Databases',
        skills: [
          { id: 'sk-pg', name: 'PostgreSQL', level: 'ADVANCED', category: 'Databases', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-mssql', name: 'MS SQL', level: 'ADVANCED', category: 'Databases', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-mysql', name: 'MySQL', level: 'ADVANCED', category: 'Databases', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-oracle', name: 'Oracle', level: 'ADVANCED', category: 'Databases', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },
      {
        name: 'DevOps & Tools',
        skills: [
          { id: 'sk-docker', name: 'Docker', level: 'ADVANCED', category: 'DevOps & Tools', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-azure', name: 'CI/CD Pipelines (Azure DevOps)', level: 'ADVANCED', category: 'DevOps & Tools', yearsOfExperience: null, projectsCount: null, description: 'Maintains Azure DevOps pipelines for mobile builds, testing and releases.' },
          { id: 'sk-git', name: 'Git', level: 'ADVANCED', category: 'DevOps & Tools', yearsOfExperience: null, projectsCount: null, description: null },
          { id: 'sk-sonarq', name: 'SonarQube', level: 'INTERMEDIATE', category: 'DevOps & Tools', yearsOfExperience: null, projectsCount: null, description: null },
        ],
      },
    ],
  },

  projects: [
    {
      id: 'proj-digital-wallet',
      name: 'Digital Wallet',
      description:
        'Compliant digital wallet for a national government payment initiative, delivered natively on iOS (SwiftUI) and Android (Jetpack Compose) with payment APIs built around regulatory requirements.',
      startDate: '2023-01-01',
      endDate: '2024-12-31',
      technologies: ['SwiftUI', 'Jetpack Compose', 'Go', 'C#', 'Payment APIs', 'Compliance'],
      links: { url: null, github: null },
      architecture: [
        {
          id: 'arch-wallet-ui',
          name: 'Wallet UI',
          nodeType: 'frontend',
          order: 0,
          responsibilities: [
            'Show wallet balances, payment status, and transaction screens',
            'Support a clear UX for government-backed payment flows',
          ],
          challenges: [
            'Keep the wallet flow understandable for broad user groups',
            'Handle payment states cleanly when transactions are pending or failed',
          ],
          solutions: [
            'Built native interfaces in SwiftUI and Jetpack Compose',
            'Focused on strong visual hierarchy for balances and payment confirmation',
          ],
          technologies: ['SwiftUI', 'Jetpack Compose'],
        },
        {
          id: 'arch-wallet-api',
          name: 'Payment API',
          nodeType: 'backend',
          order: 1,
          responsibilities: [
            'Process wallet transactions and retrieve payment status',
            'Expose reliable APIs for mobile payment flows',
          ],
          challenges: [
            'Keep mobile and backend contracts stable during policy changes',
            'Ensure payment results are accurate and traceable',
          ],
          solutions: [
            'Integrated mobile clients with server-side payment APIs',
            'Kept the flow auditable for compliance and support',
          ],
          technologies: ['Go', 'C#', 'RESTful API'],
        },
        {
          id: 'arch-wallet-compliance',
          name: 'Compliance Layer',
          nodeType: 'security',
          order: 2,
          responsibilities: [
            'Keep the wallet solution aligned with regulatory requirements',
            'Support safe rollout for a national payment initiative',
          ],
          challenges: [
            'Balance usability with strict compliance needs',
            'Avoid inconsistencies across devices and app versions',
          ],
          solutions: [
            'Validated flows against business and regulatory constraints',
            'Coordinated release readiness with internal stakeholders',
          ],
          technologies: ['Compliance', 'Mobile Payments'],
        },
      ],
    },    {
      id: 'proj-app2app-authen',
      name: 'App2AppAuthen',
      description:
        'Secure app-to-app authentication flow for Bangkok Bank that improved login security while keeping the handoff between apps smooth. Built with deep linking on iOS and Android and Go and C# APIs, and verified with a mock testing app that covers every auth path.',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      technologies: ['SwiftUI', 'Jetpack Compose', 'Deep Linking', 'Go', 'C#', 'Azure DevOps'],
      links: { url: null, github: null },
      architecture: [
        {
          id: 'arch-app2app-mobile',
          name: 'Mobile Auth Flow',
          nodeType: 'frontend',
          order: 0,
          responsibilities: [
            'Render authentication screens and approval states in iOS and Android',
            'Handle cross-app redirect and return flow with deep links',
          ],
          challenges: [
            'Keep auth handoff clear when control moves between two apps',
            'Avoid broken state when users cancel or background the flow',
          ],
          solutions: [
            'Built a mock testing app to verify every auth path',
            'Used deep-link routing with explicit success, cancel, and retry states',
          ],
          technologies: ['SwiftUI', 'Jetpack Compose', 'Deep Linking'],
        },
        {
          id: 'arch-app2app-api',
          name: 'Backend API',
          nodeType: 'backend',
          order: 1,
          responsibilities: [
            'Validate auth requests and issue response payloads for the mobile clients',
            'Support secure handoff between source app and banking app',
          ],
          challenges: [
            'Coordinate payload compatibility across two mobile apps',
            'Keep the contract stable while mobile UX kept evolving',
          ],
          solutions: [
            'Defined clear request and response DTOs for each auth step',
            'Added server-side validation to reject malformed or stale requests',
          ],
          technologies: ['Go', 'C#', 'RESTful API'],
        },
        {
          id: 'arch-app2app-sec',
          name: 'Security Layer',
          nodeType: 'security',
          order: 2,
          responsibilities: [
            'Protect user authentication during app handoff',
            'Reduce login friction without weakening security controls',
          ],
          challenges: [
            'Balance stronger security with seamless user experience',
            'Prevent spoofed redirects or invalid callbacks',
          ],
          solutions: [
            'Used signed handoff data and strict redirect validation',
            'Kept auth state short-lived and verified on every callback',
          ],
          technologies: ['Secure Deep Links', 'Authentication'],
        },
      ],
    },
    {
      id: 'proj-rate-alert',
      name: 'Currency Rate Alert',
      description:
        'Real-time exchange rate alerts on iOS and Android: users set target thresholds and receive push notifications when a rate crosses them, with alert history kept in the app.',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      technologies: ['SwiftUI', 'Jetpack Compose', 'Go', 'C#', 'Push Notifications', 'Azure DevOps'],
      links: { url: null, github: null },
      architecture: [
        {
          id: 'arch-rate-mobile',
          name: 'Mobile UI',
          nodeType: 'frontend',
          order: 0,
          responsibilities: [
            'Let users set target exchange rates and notification preferences',
            'Present live rate updates and alert history clearly',
          ],
          challenges: [
            'Make rate configuration simple on small screens',
            'Keep UI responsive while rates update in real time',
          ],
          solutions: [
            'Designed focused forms for buy and sell alert setup',
            'Used lightweight state updates for live rate refreshes',
          ],
          technologies: ['SwiftUI', 'Jetpack Compose'],
        },
        {
          id: 'arch-rate-api',
          name: 'Alert Service',
          nodeType: 'backend',
          order: 1,
          responsibilities: [
            'Evaluate user thresholds against current exchange rates',
            'Trigger notification events when a rule matches',
          ],
          challenges: [
            'Avoid duplicate alerts when the same threshold is crossed repeatedly',
            'Keep polling and notification timing predictable',
          ],
          solutions: [
            'Added rule evaluation and alert state tracking on the server',
            'Integrated push notification delivery after threshold match',
          ],
          technologies: ['Go', 'C#', 'RESTful API'],
        },
        {
          id: 'arch-rate-notify',
          name: 'Notification Layer',
          nodeType: 'notification',
          order: 2,
          responsibilities: [
            'Deliver push notifications when alerts fire',
            'Keep alert history visible in the app',
          ],
          challenges: [
            'Make sure notification delivery stays aligned with user preferences',
            'Handle alerts that arrive while the app is backgrounded',
          ],
          solutions: [
            'Used server-side push notification integration',
            'Kept history synchronized so users could audit alert events',
          ],
          technologies: ['Push Notifications', 'Mobile'],
        },
      ],
    },
    {
      id: 'proj-trip-space',
      name: 'Trip Space',
      description:
        'Trip expense management in Bangkok Bank mobile banking, covering My Trip, Group Trip and split expenses. I delivered the web experience inside the native iOS and Android apps through a WebView and a JavaScript-to-native bridge for device capabilities and app-level actions.',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      technologies: ['JavaScript', 'WebView', 'SwiftUI', 'Jetpack Compose', 'Deep Linking', 'RESTful API'],
      links: { url: null, github: null },
      architecture: [
        {
          id: 'arch-trip-web',
          name: 'Web Trip Experience',
          nodeType: 'frontend',
          order: 0,
          responsibilities: [
            'Render Trip Space journey (My Trip and Group Trip) as a web module inside mobile banking',
            'Support expense tracking, summary views, and split-expense interactions from the web layer',
          ],
          challenges: [
            'Keep UI and behavior consistent when embedded in both iOS and Android containers',
            'Maintain smooth navigation and state when users move between native screens and web screens',
          ],
          solutions: [
            'Built responsive web screens optimized for in-app WebView rendering',
            'Defined clear route/state handling for entry, return, and refresh scenarios',
          ],
          technologies: ['JavaScript', 'WebView', 'Responsive Web'],
        },
        {
          id: 'arch-trip-bridge',
          name: 'JavaScript-Native Bridge',
          nodeType: 'integration',
          order: 1,
          responsibilities: [
            'Provide a message bridge so web pages can request native resources and native actions',
            'Coordinate callback flows from native back to web for result handling',
          ],
          challenges: [
            'Design a stable cross-platform bridge contract shared by web, iOS, and Android teams',
            'Prevent race conditions and mismatched callback states across async operations',
          ],
          solutions: [
            'Introduced command-based JavaScript bridge messages with typed payloads',
            'Used correlation IDs and standardized success/failure callbacks for reliable web-native communication',
          ],
          technologies: ['JavaScript Bridge', 'SwiftUI', 'Jetpack Compose'],
        },
        {
          id: 'arch-trip-services',
          name: 'Data and Service Integration',
          nodeType: 'backend',
          order: 2,
          responsibilities: [
            'Integrate web trip flows with backend APIs for trip data, expenses, and summaries',
            'Ensure mobile session context and web requests stay synchronized',
          ],
          challenges: [
            'Keep API interactions resilient in mobile network conditions',
            'Align release timing and API compatibility across multiple teams',
          ],
          solutions: [
            'Implemented defensive request handling and user-friendly fallback states in web flows',
            'Worked with platform teams on versioned contracts and rollout validation',
          ],
          technologies: ['RESTful API', 'Mobile Integration'],
        },
      ],
    },
  ],

  certifications: [],

  articles: [
    {
      id: 'article-github',
      title: 'GitHub',
      slug: 'github',
      excerpt: 'Explore my code repositories and active projects on GitHub.',
      content: 'GitHub: https://github.com/TeeraBest',
      coverImage: null,
      tags: ['github', 'code', 'portfolio'],
      publishedAt: '2026-08-01',
    },
    {
      id: 'article-linkedin',
      title: 'LinkedIn',
      slug: 'linkedin',
      excerpt: 'View my professional background and career timeline on LinkedIn.',
      content: 'LinkedIn: https://www.linkedin.com/in/teerapon-jeamphue-35749a135',
      coverImage: null,
      tags: ['linkedin', 'career', 'profile'],
      publishedAt: '2026-08-01',
    },
    {
      id: 'article-website',
      title: 'Personal Website',
      slug: 'personal-website',
      excerpt: 'Visit my interactive resume website and project showcase.',
      content: 'Website: https://teerabest.github.io/resume_web/',
      coverImage: null,
      tags: ['website', 'resume', 'showcase'],
      publishedAt: '2026-08-01',
    },
  ],
}
