export const profile = {
  brand: "ARPIT SAHU",
  brandTag: "SYS_ENG",
  name: "Arpit Sahu",
  eyebrow: "JAVA & SPRING BOOT ENGINEER",
  headline: "Backend Systems, REST APIs & Applied AI",
  summary:
    "2027 B.Tech CSE undergraduate building secure, layered Spring Boot applications with OAuth 2.0, Hibernate/MySQL, and practical Gemini-powered Spring AI integrations.",
  location: "Bhopal, India",
  timezone: "IST (UTC+5:30)",
  email: "arpitsahu2203@gmail.com",
  availability: "Open to Software Engineer / Backend / SDE Roles (2027 Grad)",
  hasResumePdf: true,
  resumePath: `${import.meta.env.BASE_URL}resume.pdf`,
  quickStats: [
    { label: "DSA Solved", value: "285+", detail: "LeetCode & GFG" },
    { label: "Academic", value: "7.49", detail: "CGPA · LNCT Bhopal" },
    { label: "Leadership", value: "SIH Lead", detail: "Rajasthan Edu Track" },
  ],
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      handle: "@arpitsahu2203",
      url: "https://github.com/arpitsahu2203",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "arpit-sahu",
      url: "https://www.linkedin.com/in/arpit-sahu-1503b8384/",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "ArpitSahu2203 · 285+",
      url: "https://leetcode.com/u/ArpitSahu2203/",
    },
  ],
  blueprintNodes: [
    {
      id: "security",
      label: "Spring Security",
      category: "security",
      summary:
        "BCrypt login, Google & GitHub OAuth 2.0, unified account linking & session isolation.",
      targetSection: "#projects",
      x: 315,
      y: 78,
    },
    {
      id: "api",
      label: "REST API",
      category: "api",
      summary:
        "Layered Controller-Service-Repository flows with @Valid & Pageable endpoints.",
      targetSection: "#projects",
      x: 372,
      y: 146,
    },
    {
      id: "mysql",
      label: "MySQL",
      category: "data",
      summary:
        "Spring Data JPA + Hibernate persistence across MySQL 8 and TiDB Cloud.",
      targetSection: "#skills",
      x: 386,
      y: 214,
    },
    {
      id: "ai",
      label: "Spring AI",
      category: "ai",
      summary:
        "Gemini-powered DSA complexity reviews, pitfall analysis & email drafting.",
      targetSection: "#projects",
      x: 316,
      y: 274,
    },
    {
      id: "dsa",
      label: "285+ DSA",
      category: "dsa",
      summary:
        "Arrays, trees, graphs, DP, and core patterns solved on LeetCode & GFG.",
      targetSection: "#track-record",
      x: 314,
      y: 356,
    },
  ],
};
