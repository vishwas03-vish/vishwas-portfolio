// ─────────────────────────────────────────────────────────────
//  All the content on your site lives in this file.
//  Edit text here; you don't need to touch the components.
//
//  Anything set to null (or an empty list) is simply hidden,
//  so you can leave a field empty until you have the real thing.
//
//  Media for the case studies lives in /public/case-studies/<id>/.
//  Every image needs alt text describing what it shows.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Vishwas B M",
  headline: "Forward Deployed Engineer (new grad, 2027)",
  subline: "I turn real user problems into working software, with AI, full-stack and robotics.",
  location: "Shivamogga, Karnataka, India",
  email: "vishwasvishu376@gmail.com",
  resume: "/vishwas_resume.pdf",
  availability: "Open to new-grad FDE roles from January 2027, remote or on-site.",
};

export const socials = [
  { label: "GitHub", handle: "vishwasvishubm", url: "https://github.com/vishwasvishubm" },
  { label: "LinkedIn", handle: "vishwas-b-m", url: "https://www.linkedin.com/in/vishwas-b-m" },
  { label: "X", handle: "@Vishwas369", url: "https://x.com/Vishwas369" },
  { label: "Instagram", handle: "@ofcoursevish", url: "https://www.instagram.com/ofcoursevish" },
];

// ── Featured case studies ─────────────────────────────────────
// Each one reads as a short story: Problem, People, What I built,
// Decisions, Result/Status. Leave a part null to hide it.
export const caseStudies = [
  {
    id: "bus-network",
    name: "JNNCE Bus Network",
    tagline: "A cross-platform mobile app for the college bus network",
    meta: ["Lead story", "Team lead", "React Native, Expo, Google Maps API"],
    problem:
      "Students had no dependable way to see where their assigned bus was or when it would reach their stop. The app is designed to solve that for every student, driver and the college that runs the buses.",
    people: [
      {
        who: "Students",
        text: "need to know where their own bus is and when it will reach their stop, so I built live location, ETA and alerts for each student's assigned bus.",
      },
      {
        who: "Drivers",
        text: "need a simple way to run each trip and check who has boarded, so they get their own interface with trip management and QR-based boarding.",
      },
      {
        who: "Management",
        text: "needs to plan across the whole fleet, so I modelled the college's 40-bus network with simulated trips, with an admin dashboard planned next.",
      },
    ],
    built: [
      "Separate student and driver interfaces in one React Native and Expo app.",
      "Live bus location and ETA on Google Maps, with alerts for each student's assigned bus.",
      "QR-based boarding, so drivers can mark who is on the bus at each stop.",
      "The 40-bus network modelled with simulated trips.",
    ],
    decisions: [
      "Cross-platform with React Native and Expo, so one codebase serves every student's phone.",
      "Simulated trips first: the full 40-bus network can be exercised before live phone GPS is switched on.",
    ],
    statusLabel: "Status",
    status: "Pre-launch prototype, launching January 2027.",
    next: "Firebase, live phone GPS and an admin dashboard.",
    media: {
      video: {
        src: "/case-studies/jnnce-bus-app/demo.mp4",
        poster: "/case-studies/jnnce-bus-app/poster.jpg",
        caption: "App walkthrough (45 seconds): live bus location, the driver's trip screen, boarding and the route view.",
      },
      images: [],
    },
    links: [],
  },
  {
    id: "ghost-data-audit-agent",
    name: "Ghost Data Audit Agent",
    tagline: "A privacy-compliance agent that checks deleted data is really gone",
    meta: ["HackerRank Orchestrate 2026", "24-hour hackathon", "Python, SQLite, Gemini API, Pydantic, PyMuPDF"],
    problem:
      "A deletion request is only done when the customer's data is gone everywhere: databases, replicas, logs, PDFs and screenshots. The task was to verify that for every request and produce an evidence-backed remediation plan.",
    people: null,
    built: [
      "Evidence-backed remediation plans for 518 deletion requests.",
      "Normalized 94 evidence files in 10 formats, using bipartite matching to attribute deleted records without guessing ownership.",
    ],
    decisions: [
      "Rules are plain Python. Identity resolution, replica state and policy rules have to give the same, auditable answer on every run, so they are deterministic code, not model output.",
      "Gemini is used only where fixed rules can't work: transcribing screenshots and classifying intent in requests written in several languages.",
    ],
    status:
      "100% status accuracy and 96.2% step-level F1 (100% precision), measured across 20 adversarial tests, at about $0.08 per run.",
    next: null,
    media: { video: null, images: [] },
    links: [{ label: "Code on GitHub", url: "https://github.com/vishwasvishubm/ghost-data-audit-agent" }],
  },
  {
    id: "v-mitra",
    name: "V-M.I.T.R.A",
    tagline: "Virtual Mentor for Intelligent Technical and Robotics Analysis",
    meta: ["Team lead, team of 4", "ROS 2 Jazzy, Gazebo, React, FastAPI"],
    problem:
      "V–M.I.T.R.A is a smart virtual robotics laboratory that connects an interactive learning platform with ROS 2 and simulation tools, enabling students to learn, execute, and analyze robotics experiments in a guided environment.",
    people: [
      {
        who: "Students",
        text: "learning robotics, who work through each experiment in a guided environment.",
      },
    ],
    built: [
      "Each experiment pairs a step-by-step procedure with real ROS 2 terminals and a live Gazebo view in the browser, plus an AI tutor.",
      "Experiments cover SLAM mapping, autonomous navigation, obstacle avoidance, LiDAR integration and TurtleBot simulation, with AI-assisted debugging.",
    ],
    decisions: null,
    status: "First version built in three months by a team of four.",
    next: null,
    media: {
      video: null,
      images: [
        {
          src: "/case-studies/v-mitra/obstacle-avoidance-lab.webp",
          width: 1920,
          height: 1080,
          alt: "The V-M.I.T.R.A lab running the Obstacle Avoidance experiment: a step-by-step procedure on the left, ROS 2 launch logs in a terminal in the middle, and Gazebo Sim on the right showing a TurtleBot3 inside a walled world with pillars.",
          caption: "Experiment 5, Obstacle Avoidance: procedure, ROS 2 terminal and Gazebo side by side.",
        },
      ],
    },
    links: [],
  },
];

// ── Robotics section ──────────────────────────────────────────
export const robotics = {
  vmitra: {
    features: [
      "SLAM mapping",
      "Autonomous navigation",
      "Obstacle avoidance",
      "LiDAR integration",
      "TurtleBot simulation",
      "AI-assisted debugging",
    ],
    stack: [
      "ROS 2 Jazzy",
      "Python",
      "URDF",
      "ament_cmake",
      "Gazebo",
      "RViz",
      "rosbridge",
      "React",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Ubuntu",
    ],
  },
  webTerminal: {
    name: "ROS 2 Web Terminal",
    summary:
      "A real Ubuntu terminal in the browser for running ROS 2. Run a launch file and the Gazebo or RViz view opens in its own tab, rendered on a headless server.",
    highlights: [
      "Real bash shell streamed over WebSockets, protected with a token.",
      "Detects ros2 launch and opens the simulation view automatically.",
      "Headless Gazebo and RViz shown in the browser with Xvfb, x11vnc and noVNC.",
    ],
    stack: "React, Vite, xterm.js, Node.js, node-pty, WebSockets, noVNC, ROS 2",
  },
  reposUrl: "https://github.com/vishwasvishubm?tab=repositories&q=ROS+2",
};

// ── More projects (short cards) ───────────────────────────────
export const moreProjects = [
  {
    id: "autonomous-trading-bot",
    name: "Autonomous Trading Bot",
    meta: "2nd prize, MANTHAN 2026 · Team Tit4Tat",
    summary:
      "An explainable trading bot that reads a live Kafka stream of prices and news and places its own orders through a REST gateway. It returned +107.9% against the market's +81.5% over 1,008 trading days on 40 unseen stocks in the official pre-flight test.",
    stack: "Python, Kafka, REST APIs, pandas, Streamlit",
    link: { label: "Code on GitHub", url: "https://github.com/vishwasvishubm/autonomous-trading-bot" },
  },
  {
    id: "friday-os",
    name: "FRIDAY OS",
    meta: "Personal project",
    summary:
      "A lightweight, modular desktop assistant for Windows 11 with wake-word detection, voice interaction, task execution and desktop automation, without needing a large language model running locally.",
    stack: "Python, OpenWakeWord, speech and audio processing",
    link: null,
  },
  {
    id: "classpulse",
    name: "ClassPulse",
    meta: "Personal project",
    summary:
      "A real-time class notification and timetable system. Students get reminders, live class countdowns and announcements, while administrators manage the schedules behind them.",
    stack: "React, Vite, Tailwind CSS",
    link: null,
  },
  {
    id: "routex",
    name: "RouteX",
    meta: "Team lead",
    summary:
      "An AI-assisted platform for planning group trips and shared expenses, with itinerary help from the OpenAI API, routes on Google Maps and Mapbox, and destination weather from OpenWeatherMap.",
    stack: "Python, JavaScript, Tailwind CSS, OpenAI API, Google Maps, Mapbox",
    link: null,
  },
];

// ── How I work ────────────────────────────────────────────────
export const workSteps = [
  {
    step: "Listen to users",
    text: "Start with the people who will use it. On the bus app that meant students, drivers and college management, who each need something different.",
  },
  {
    step: "Scope the problem",
    text: "Turn what I hear into one clear problem and a first version small enough to build, then say plainly what comes next.",
  },
  {
    step: "Build and ship",
    text: "Use the simplest reliable tool for each part. In the Ghost Data Audit Agent, rules are plain Python and the model only handles what rules can't.",
  },
  {
    step: "Improve from feedback",
    text: "Test against real conditions and change what doesn't hold up, then go back to the users and repeat.",
  },
];

export const leadership = [
  {
    title: "Technical team head, FOSSHACK",
    detail:
      "Led the technical side of FOSSHACK, a 36-hour FOSS United hackathon held at PES ITM, Shivamogga, and helped conduct the event.",
    year: "2025",
  },
  {
    title: "Team lead, V-M.I.T.R.A",
    detail: "Led a team of four to design and build the first version in three months.",
    year: "2026",
  },
];

// Competition results. `place` shows in the left column.
export const achievements = [
  {
    place: "2nd prize",
    title: "MANTHAN 2026 hackathon",
    event: "Team Tit4Tat",
    detail:
      "Built an autonomous, explainable trading bot that trades from a live Kafka price and news stream. It returned +107.9% vs the market's +81.5% on 40 unseen stocks in the official pre-flight test.",
  },
  {
    place: "2nd place",
    title: "Engineering a Way Out",
    event: "State-level technical symposium, Aditya 2K24, JNNCE Shivamogga",
    detail: "Developed an agriculture-focused solution to improve farming methods and crop growth efficiency.",
  },
  {
    place: "2nd place",
    title: "Hack-X hackathon",
    event: "MYSTERIO 6.0, JNNCE Shivamogga",
    detail: "Built a real-time class notification system with browser and WhatsApp alerts, using React.",
  },
];

// Skills I can explain in an interview.
export const skills = [
  { group: "AI", items: ["Python", "Gemini API", "OpenAI API", "Prompt design", "Structured outputs"] },
  {
    group: "Full-stack and mobile",
    items: ["JavaScript", "React", "React Native", "Expo", "FastAPI", "Node.js", "REST APIs", "WebSockets"],
  },
  { group: "Data", items: ["pandas", "SQLite", "PostgreSQL", "Pydantic"] },
  { group: "Robotics", items: ["ROS 2", "Gazebo", "RViz", "URDF", "SLAM"] },
  { group: "Tools", items: ["Git and GitHub", "Docker", "Ubuntu Linux", "Kafka"] },
];

// `featured: true` certificates are always shown; the rest sit behind "Show all".
export const certifications = [
  {
    title: "The Ultimate 2025 Fullstack Web Development Bootcamp",
    issuer: "Udemy",
    year: "2026",
    url: "/certificates/fullstack-web-development-udemy.pdf",
    featured: true,
  },
  {
    title: "Understanding LLMs and Basic Prompting Techniques",
    issuer: "CodeSignal",
    year: "2026",
    url: "/certificates/prompt-engineering-codesignal.pdf",
    featured: true,
  },
  {
    title: "Agentic AI Day",
    issuer: "Google Cloud and Hack2skill",
    year: "2025",
    url: "/certificates/google-agentic-ai-day.pdf",
    featured: true,
  },
  {
    title: "Maths for Machine Learning",
    issuer: "Scaler Topics",
    year: "2026",
    url: "/certificates/maths-for-machine-learning-scaler.pdf",
  },
  {
    title: "Employability Skill Training Programme",
    issuer: "Mahindra Pride Classroom, Naandi Foundation",
    year: "2026",
    url: "/certificates/employability-skill-training-mahindra.pdf",
  },
  {
    title: "Adobe India Hackathon, Round 1",
    issuer: "Adobe",
    year: "2025",
    url: "/certificates/adobe-india-hackathon.pdf",
  },
  {
    title: "SHE Secure 2025, national 24-hour hackathon",
    issuer: "AI & ML Department, JNNCE with Hack2skill",
    year: "2025",
    url: "/certificates/she-secure-2025.pdf",
  },
  {
    title: "Electric Drive Systems: Batteries, Powertrains and Transmissions",
    issuer: "L&T EduTech",
    year: "2025",
    url: "/certificates/lt-electric-drive-systems.pdf",
  },
  {
    title: "Fundamentals of Electric and Hybrid Electric Vehicle Technology",
    issuer: "L&T EduTech",
    year: "2024",
    url: "/certificates/lt-electric-hybrid-vehicle.pdf",
  },
];

export const channels = [
  {
    handle: "@ofcoursevish",
    url: "https://www.instagram.com/ofcoursevish",
    about: "my learning journey, currently the ZERO → ROBOT series",
  },
  {
    handle: "@brotechkannada",
    url: "https://www.instagram.com/brotechkannada",
    about: "tech, AI, and useful tips and tricks",
  },
];

export const about = {
  paragraphs: [
    "I'm a final-year Robotics and AI engineering student at JNNCE, Shivamogga, graduating in 2027.",
    "I've built AI agents, full-stack web apps, a mobile app and ROS 2 robotics tools, and led the teams on several of them.",
  ],
  languages: ["English (fluent)", "Kannada (native)", "Hindi (intermediate)", "Spanish (intermediate)"],
  offTheClock: ["Chess", "Basketball", "Video games"],
};

export const education = [
  {
    degree: "B.E. in Robotics and Artificial Intelligence",
    school: "JNNCE, Shivamogga",
    years: "2023 – 2027",
    score: "CGPA 7.98",
  },
  {
    degree: "Pre-University",
    school: "PACE U.M.P.U College, Shivamogga",
    years: "2021 – 2023",
    score: "81.17%",
  },
  {
    degree: "SSLC",
    school: "S.R.V.K, Shivamogga",
    years: "2021",
    score: "89%",
  },
];
