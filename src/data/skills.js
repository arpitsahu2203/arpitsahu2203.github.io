export const skillGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    tag: "LANG",
    summary:
      "Strongly typed backend programming, relational querying, and client interactivity.",
    items: [
      {
        name: "Java (8 & 21)",
        description:
          "Primary language for OOP, collections, streams, and Spring Boot backend services across both flagship apps.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "SQL",
        description:
          "Relational querying, joins, aggregations, filtering, and schema modeling certified via Infosys Springboard.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "JavaScript",
        description:
          "DOM interactions, debounced instant search (⌘K), async fetch calls, and interactive UI state.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0", "Portfolio"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & AI",
    tag: "CORE",
    summary:
      "Layered Spring Boot architecture, REST endpoints, persistence, and Gemini AI integration.",
    items: [
      {
        name: "Spring Boot",
        description:
          "Auto-configured production backend foundation structuring controllers, services, repositories, and Docker builds.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Spring MVC",
        description:
          "Server-rendered Thymeleaf routes alongside JSON REST endpoints with flash messaging and form binding.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Spring Security 6.x",
        description:
          "Filter-chain security, form authentication, route guards, and OAuth2 client integration.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "REST APIs",
        description:
          "Clean JSON endpoints with Jakarta Bean Validation (@Valid), ownership enforcement, and status handling.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Spring Data JPA",
        description:
          "Repository abstractions, custom query methods, and server-side Pageable pagination & dynamic sorting.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Hibernate",
        description:
          "ORM entity mapping across relationships (User, Contact, SocialLink, Problem, ProblemAiReview).",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Spring AI",
        description:
          "ChatClient integration with Google Gemini generating structured DSA reviews, complexity bounds, and recall quizzes.",
        usedIn: ["DevTracker"],
      },
    ],
  },
  {
    id: "database",
    title: "Database & Connectivity",
    tag: "DATA",
    summary:
      "Relational persistence in local MySQL 8 and cloud serverless TiDB.",
    items: [
      {
        name: "MySQL",
        description:
          "Primary relational database running locally via MySQL 8 / Docker Compose and in production on TiDB Cloud.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "JDBC",
        description:
          "Underlying Java database connectivity foundation powering connection pooling and Spring Data persistence.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
    ],
  },
  {
    id: "security",
    title: "Security & Identity",
    tag: "AUTH",
    summary:
      "Multi-provider OAuth2 linking, password hashing, and strict user data isolation.",
    items: [
      {
        name: "OAuth 2.0",
        description:
          "Google OIDC & GitHub OAuth2 login including private GitHub email resolution and unified account linking.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "BCrypt",
        description:
          "Adaptive salted password hashing via Spring Security's PasswordEncoder for local accounts.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Role-Based Access Control",
        description:
          "Role-gated routes combined with per-user ownership checks so users only read or mutate their own records.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    tag: "UI",
    summary:
      "Responsive React SPAs, server-rendered Thymeleaf views, and utility-first Tailwind CSS.",
    items: [
      {
        name: "React",
        description:
          "Component-driven SPAs with interactive state management and Motion (Framer Motion) animations.",
        usedIn: ["Portfolio"],
      },
      {
        name: "Tailwind CSS",
        description:
          "Utility-first responsive styling with dark/light theme tokens across dashboards and this portfolio.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0", "Portfolio"],
      },
      {
        name: "Thymeleaf",
        description:
          "Spring-integrated server-side HTML templates with reusable fragments and security-aware rendering.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "HTML5 & CSS3",
        description:
          "Semantic accessible markup, CSS custom properties, scrollspy, and compositor-friendly transitions.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0", "Portfolio"],
      },
    ],
  },
  {
    id: "tools",
    title: "DevOps, Cloud & Tools",
    tag: "OPS",
    summary:
      "Containerized local/cloud delivery, API testing, and cloud media/mail integrations.",
    items: [
      {
        name: "Docker",
        description:
          "Multi-stage Java 21 + Maven Dockerfiles and docker-compose.yml stacks pairing Spring Boot with MySQL 8.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Git & GitHub",
        description:
          "Version control, branching, and automated GitHub Actions CI/CD deployment to GitHub Pages.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0", "Portfolio"],
      },
      {
        name: "Postman",
        description:
          "Endpoint testing and payload validation for REST routes, OAuth flows, and AI endpoints.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "Cloudinary",
        description:
          "Cloud media upload and hosted contact avatar delivery via imageServiceImpl.",
        usedIn: ["Smart Contact Manager 2.0"],
      },
      {
        name: "IntelliJ IDEA & Antigravity IDE",
        description:
          "Primary Java/Spring debugging IDE and AI-assisted development workflow.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0", "Portfolio"],
      },
    ],
  },
  {
    id: "cs",
    title: "Core CS Fundamentals",
    tag: "CS",
    summary:
      "Problem-solving foundations backed by 285+ DSA solutions and coursework.",
    items: [
      {
        name: "Data Structures & Algorithms",
        description:
          "285+ solved problems across LeetCode & GeeksforGeeks covering arrays, trees, graphs, and dynamic programming.",
        usedIn: ["DevTracker"],
      },
      {
        name: "OOP & Software Engineering",
        description:
          "Clean layered architecture, interface-driven service abstractions, and unit/controller testability.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
      {
        name: "DBMS, OS & Computer Networks",
        description:
          "Relational normalization, indexing, concurrency, HTTP/OAuth protocols, and process fundamentals.",
        usedIn: ["DevTracker", "Smart Contact Manager 2.0"],
      },
    ],
  },
];
