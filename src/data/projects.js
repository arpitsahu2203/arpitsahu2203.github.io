export const projects = [
  {
    id: "devtracker",
    index: "01",
    title: "DevTracker",
    subtitle: "Tactical DSA Command Center & AI Revision Coach",
    description:
      "Full-stack DSA practice & interview prep platform built with Java 21, Spring Boot, Spring Security, Spring AI, MySQL/TiDB, Thymeleaf, and Tailwind CSS — deployed live via Docker & Render.",
    highlights: [
      "Dual-flow auth merging form login (BCrypt), Google OIDC, and GitHub OAuth2 with private email resolution (/user/emails) and unified account linking.",
      "Problem tracking with difficulty (EASY, MEDIUM, HARD), 40+ topic tags, attempt counts, revisit flags, and sub-50ms client search + multi-criteria filtering (GET /problems).",
      "Gemini AI Revision Coach via Spring AI ChatClient (POST /problems/{id}/ai-review) generating Big-O bounds, core invariants, pitfalls, checklists, and recall quizzes.",
      "Packaged with multi-stage Dockerfile, Docker Compose (App + MySQL 8), Render Blueprint (render.yaml), and JUnit tests across controllers, services, and OAuth handlers.",
    ],
    techStack: [
      "Java 21",
      "Spring Boot",
      "Spring Security 6.x",
      "Spring AI",
      "Gemini API",
      "MySQL / TiDB",
      "Thymeleaf",
      "Tailwind CSS",
      "GSAP",
      "Docker",
    ],
    githubUrl: "https://github.com/arpitsahu2203/Dev-Track",
    liveUrl: "https://dev-tracker-1q3t.onrender.com",
    architecture: {
      summaryBadge: "Java 21 · Spring AI · OAuth2 Linking · Docker",
      pipelines: [
        {
          name: "Auth & Unified Account Linking",
          nodes: [
            { label: "Browser", sublabel: "Form / OAuth2", layer: "client" },
            {
              label: "SecurityConfig",
              sublabel: "BCrypt + OIDC",
              layer: "security",
            },
            {
              label: "GithubEmailResolver",
              sublabel: "/user/emails API",
              layer: "api",
            },
            {
              label: "OAuthSuccessHandler",
              sublabel: "Email Dedup",
              layer: "security",
            },
            { label: "UserRepository", sublabel: "MySQL / TiDB", layer: "data" },
          ],
        },
        {
          name: "DSA Tracking & Spring AI Coach",
          nodes: [
            {
              label: "ProblemController",
              sublabel: "CRUD + Filters",
              layer: "api",
            },
            {
              label: "ProblemService",
              sublabel: "Ownership Guard",
              layer: "api",
            },
            {
              label: "AiReviewService",
              sublabel: "Spring AI ChatClient",
              layer: "ai",
            },
            { label: "Gemini API", sublabel: "Structured Output", layer: "ai" },
            {
              label: "ProblemAiReview",
              sublabel: "Persisted Entity",
              layer: "data",
            },
          ],
        },
      ],
      endpoints: [
        {
          method: "GET",
          path: "/problems",
          purpose:
            "ProblemController multi-criteria filtering (difficulty, platform, 40+ topic tags, date, revisit)",
        },
        {
          method: "POST",
          path: "/problems/{id}/ai-review",
          purpose:
            "ProblemAiReviewService → Gemini structured complexity, pitfalls, checklist & recall quiz",
        },
      ],
      entities: [
        "User",
        "Problem",
        "ProblemAiReview",
        "HardnessLevel",
        "Providers",
      ],
      securityNotes:
        "GithubEmailResolvingOAuth2UserService + OAuthAuthenticationSuccessHandler merge Form, Google & GitHub logins cleanly under one verified email.",
      infraNotes:
        "Multi-stage Dockerfile, docker-compose.yml (App + MySQL 8), Render Blueprint, plus unit/controller tests.",
    },
  },
  {
    id: "smart-contact-manager",
    index: "02",
    title: "Smart Contact Manager 2.0",
    subtitle: "Layered Contact Directory, Cloudinary Media & Gmail/AI Comms",
    description:
      "Full-stack Spring Boot contact platform featuring layered MVC + REST APIs, OAuth2 sign-in, Cloudinary image storage, server-side pagination, Gmail sending, and Gemini-assisted email drafting.",
    highlights: [
      "Layered architecture across ContactController, ContactApiController, EmailApiController, Services, and Repositories backed by MySQL 8 & Hibernate.",
      "Secured with Spring Security 6.x — BCrypt form login, RBAC, Google & GitHub OAuth2, and strict per-user ownership checks on /SMC/api/** endpoints.",
      "Integrated Cloudinary (imageServiceImpl) for cloud contact avatars plus server-side Pageable pagination, sorting, and Jakarta @Valid validation.",
      "Built an integrated Gmail API sender (GmailApiSenderService) with attachment support, sent-email history, and Gemini AI draft generation/refinement.",
    ],
    techStack: [
      "Java 21",
      "Spring Boot",
      "Spring Security 6.x",
      "Spring Data JPA",
      "Hibernate",
      "MySQL 8",
      "Cloudinary",
      "Gmail API",
      "Gemini API",
      "Docker",
    ],
    githubUrl: "https://github.com/arpitsahu2203/SCM-Smart-Contact-Manager-",
    liveUrl: "",
    architecture: {
      summaryBadge: "MVC + REST · Gmail API · Cloudinary · Gemini",
      pipelines: [
        {
          name: "Contact & Ownership Core",
          nodes: [
            { label: "Thymeleaf UI", sublabel: "Dark/Light Views", layer: "client" },
            {
              label: "SecurityConfig",
              sublabel: "RBAC + OAuth2",
              layer: "security",
            },
            {
              label: "ContactApiController",
              sublabel: "Owner Guard",
              layer: "api",
            },
            {
              label: "contactServiceImpl",
              sublabel: "Pageable + @Valid",
              layer: "api",
            },
            {
              label: "MySQL 8",
              sublabel: "Users / Contact / Links",
              layer: "data",
            },
          ],
        },
        {
          name: "AI Drafting & Cloud Comms",
          nodes: [
            {
              label: "EmailApiController",
              sublabel: "/SMC/api/email/**",
              layer: "api",
            },
            {
              label: "GeminiAiEmailService",
              sublabel: "Generate / Refine",
              layer: "ai",
            },
            {
              label: "GmailApiSender",
              sublabel: "Google OAuth Token",
              layer: "security",
            },
            {
              label: "imageServiceImpl",
              sublabel: "Cloudinary CDN",
              layer: "ai",
            },
            {
              label: "SentEmail Repo",
              sublabel: "History + Attachments",
              layer: "data",
            },
          ],
        },
      ],
      endpoints: [
        {
          method: "GET",
          path: "/SMC/api/contacts/{id}",
          purpose:
            "Fetch, update (PUT), or delete (DELETE) contact details with signed-in ownership verification",
        },
        {
          method: "POST",
          path: "/SMC/api/email/ai/generate",
          purpose:
            "Generate & refine contact email drafts via Gemini + query /SMC/api/email/history/{contactId}",
        },
      ],
      entities: [
        "Users",
        "Contact",
        "SocialLink",
        "SentEmail",
        "EmailAttachment",
      ],
      securityNotes:
        "All /SMC/user/** and /SMC/api/** routes enforce authentication + ownership; GoogleOAuthTokenHelper manages Gmail send tokens.",
      infraNotes:
        "Docker Compose (Spring Boot + MySQL 8), Spring Data Pageable sorting, Cloudinary media pipeline.",
    },
  },
];
