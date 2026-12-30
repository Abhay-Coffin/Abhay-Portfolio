
// ============================================================
// PORTFOLIO DATA — ABHAY SHARMA
// Update this file whenever your profile or projects change.
// ============================================================

export const profile = {
  name: "Abhay Sharma",
  initials: "AS",
  role: "Full-Stack Developer",
  email: "sharmaabhay0501@gmail.com",
  location: "India",

  github: "https://github.com/Abhay-Coffin",
  linkedin: "https://www.linkedin.com/in/abhay-sharma-84998531b",

  resume: "/resume.pdf",

  intro: "I build",
  highlight: "digital products that solve real problems.",

  summary:
    "Computer Science graduate and Full-Stack Developer with hands-on experience building responsive web applications, REST APIs, authentication systems, and real-time features. I enjoy turning ideas into working software through practical problem-solving, clean code, and continuous improvement.",

  status: "Open to entry-level software engineering roles"
};

// ============================================================
// AREAS OF EXPERTISE
// ============================================================

export const focusAreas = [
  {
    id: "01",
    title: "Frontend Engineering",
    detail:
      "Building responsive and accessible user interfaces with reusable React components, structured state management, and attention to user experience.",
    tools: "React · JavaScript · HTML · CSS"
  },
  {
    id: "02",
    title: "Backend Development",
    detail:
      "Developing REST APIs, implementing authentication and authorization, integrating databases, validating requests, and building real-time application features.",
    tools: "Node.js · Express · MongoDB · Socket.IO"
  },
  {
    id: "03",
    title: "Problem Solving & Product Thinking",
    detail:
      "Breaking down requirements into practical features, debugging application issues, organizing development workflows, and improving maintainability.",
    tools: "C++ · Python · Java · Git"
  }
];

// ============================================================
// PROJECTS
// ============================================================

export const projects = [
  {
    id: "01",
    name: "NexusFlow",
    category: "Full-stack · IoT",
    subtitle: "Visual IoT Telemetry & Rule Engine",

    description:
      "A full-stack IoT monitoring dashboard that simulates connected devices, displays sensor telemetry, evaluates configurable threshold rules, and manages alerts through a centralized interface.",

    challenge:
      "Make incoming device data easier to monitor and turn important sensor conditions into actionable alerts.",

    build: [
      "Device management and live telemetry monitoring",
      "Configurable threshold rules and alert lifecycle",
      "Analytics dashboard with historical sensor readings"
    ],

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Recharts"
    ],

    accent: "violet",
    github: "https://github.com/Abhay-Coffin/NexusFlow",
    live: "",
    featured: true
  },

  {
    id: "02",
    name: "DevCollab",
    category: "Full-stack · Collaboration",
    subtitle: "Real-time Project Collaboration Workspace",

    description:
      "A MERN-based collaboration application designed to organize projects, tasks, team members, and discussions, with authentication and real-time updates.",

    challenge:
      "Create a shared workspace where team activities remain organized and updates are reflected without repeatedly refreshing the application.",

    build: [
      "JWT authentication and role-based access control",
      "Project, task, member, and comment workflows",
      "Real-time collaboration updates using Socket.IO"
    ],

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT"
    ],

    accent: "blue",
    github: "https://github.com/Abhay-Coffin/DevCollab",
    live: "",
    featured: true
  },

  {
    id: "03",
    name: "ProxiSpeak",
    category: "Realtime · WebRTC",
    subtitle: "WebRTC & Spatial Audio Prototype",

    description:
      "A proximity-based audio prototype exploring peer-to-peer communication, WebRTC connections, Socket.IO signaling, and spatial audio behavior.",

    challenge:
      "Explore how participant positions can influence the volume and direction of audio in a real-time communication experience.",

    build: [
      "Microphone access and WebRTC peer connection prototype",
      "Socket.IO signaling for connection coordination",
      "Coordinate-based audio volume and stereo panning"
    ],

    stack: [
      "WebRTC",
      "Socket.IO",
      "JavaScript",
      "Node.js",
      "Web Audio API"
    ],

    accent: "orange",

    // Add the repository URL after the project files are pushed.
    github: "",
    live: "",
    featured: false
  }
];

// ============================================================
// TECHNICAL SKILLS
// ============================================================

export const skills = [
  {
    title: "Frontend",
    items: [
      "JavaScript",
      "React",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Redux Toolkit"
    ]
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT Authentication"
    ]
  },
  {
    title: "Data & Developer Tools",
    items: [
      "MongoDB",
      "Git",
      "GitHub",
      "Postman",
      "VS Code"
    ]
  },
  {
    title: "Programming & Fundamentals",
    items: [
      "C++",
      "Python",
      "Java",
      "Problem Solving"
    ]
  }
];

// ============================================================
// EDUCATION & EXPERIENCE
// ============================================================

export const journey = [
  {
    date: "2026",
    type: "Education",
    title: "B.Tech — Computer Science & Engineering",
    place: "Graduate · June 2026",
    detail:
      "Completed undergraduate studies in Computer Science and Engineering, developing foundations in programming, software development, data structures, and computer science."
  },
  {
    date: "Internship",
    type: "Experience",
    title: "Web Development Intern",
    place: "Infotact Solutions",
    detail:
      "Gained practical experience with the MERN stack, applied web development concepts, and built two projects as part of hands-on internship work."
  }
];
