export const personalInfo = {
  name: "Saba",
  fullName: "Saba Gul Zakir",
  title: "Software Developer",
  typingRoles: [
    "Computer Science Student",
    "Software Developer",
    "C++ & Web Developer",
    "Database Enthusiast",
  ],
  intro:
    "Computer Science student at Kohsar University Murree. I build desktop apps, databases, and web projects — always working on the next skill.",
  email: "sabagulzakir786@gmail.com",
  location: "Murree, Pakistan",
  profileImage: "/saba.jpeg",
  social: {
    github: "https://github.com/sabagulzakir",
    linkedin:
      "https://www.linkedin.com/in/saba-gul-zakir-37a553359?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "mailto:sabagulzakir786@gmail.com",
  },
};

export const about = {
  bio: "I'm a Computer Science student at Kohsar University Murree (2023–present). My coursework and projects focus on C++, SQL, and web development with React. I enjoy turning assignment ideas into working software and picking up new tools along the way.",
  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "Kohsar University Murree",
    period: "2023 — Present",
    gpa: "3.72",
  },
  careerGoals:
    "Complete my degree with strong grades, publish more projects on GitHub, and land an internship or junior developer role where I can contribute to real products.",
  personalSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Time Management",
    "Technical Writing",
    "Debugging",
    "Self-directed Learning",
  ],
};

export const skills = [
  { name: "C++", level: 85, category: "Languages" },
  { name: "SQL", level: 80, category: "Database" },
  { name: "HTML", level: 90, category: "Frontend" },
  { name: "CSS", level: 88, category: "Frontend" },
  { name: "JavaScript", level: 85, category: "Frontend" },
  { name: "React", level: 82, category: "Frontend" },
  { name: "AI/ML Basics", level: 70, category: "AI" },
  { name: "Database Management", level: 78, category: "Database" },
];

export const projects = [
  {
    id: 1,
    title: "Bank Management System",
    description:
      "Desktop application for managing customer accounts, transactions, and basic banking operations.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    technologies: ["C++", "File I/O", "OOP"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "landmark",
  },
  {
    id: 2,
    title: "2048 Game in SFML",
    description:
      "2048 puzzle game with score tracking and keyboard controls, built with SFML in C++.",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
    technologies: ["C++", "SFML", "Game Dev"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "gamepad2",
  },
  {
    id: 3,
    title: "Sports Club Database",
    description:
      "Database design and SQL implementation for club members, events, and registrations.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
    technologies: ["SQL", "MySQL", "ER Diagrams"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "database",
  },
  {
    id: 4,
    title: "Binary to Decimal Converter",
    description:
      "Web tool to convert between binary, decimal, hexadecimal, and octal with input validation.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "binary",
  },
  {
    id: 5,
    title: "AI Healthcare Workflow System",
    description:
      "Course project exploring workflow steps for healthcare scheduling and patient data handling.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
    technologies: ["Python", "React", "ML Basics"],
    github: "https://github.com/sabagulzakir",
    demo: null,
    icon: "heart-pulse",
  },
];

export const timeline = [
  {
    id: 1,
    type: "education",
    title: "B.S. Computer Science",
    organization: "Kohsar University Murree",
    period: "2023 — Present",
    description:
      "Studying data structures, programming, databases, software engineering, and related CS coursework.",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
