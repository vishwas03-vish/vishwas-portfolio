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
  phone: "+91 94824 80642",
  resume: "/vishwas_resume.pdf",
  // Shown on the home view, the hero and in the terminal.
  openTo: "Open to robotics internships, and to new-grad FDE roles from January 2027. Remote or on-site.",
  // Shown in the About and contact sections.
  availability: "Open to new-grad FDE roles from January 2027, remote or on-site.",
};

export const socials = [
  { label: "GitHub", handle: "vishwasvishubm", url: "https://github.com/vishwasvishubm" },
  { label: "LinkedIn", handle: "vishwas-b-m", url: "https://www.linkedin.com/in/vishwas-b-m" },
  { label: "X", handle: "@Vishwas369", url: "https://x.com/Vishwas369" },
  { label: "Instagram", handle: "@ofcoursevish", url: "https://www.instagram.com/ofcoursevish" },
];

// The project shown beside the headline at the top of the page.
export const heroFeature = {
  href: "#track-nes",
  image: "/case-studies/jnnce-bus-app/poster.jpg",
  alt: "track NES on a phone: a map with the bus's live position, the stop it is at, and the next stops with their expected times.",
  caption: "track NES, live bus tracking for NES school and college buses.",
  linkText: "Read the case study",
};

// ── Featured case studies ─────────────────────────────────────
// Each one reads as a short story: problem, people, what I built,
// decisions, result. `notes` sit in the margin. Leave a part null to hide it.
export const caseStudies = [
  {
    id: "track-nes",
    name: "track NES",
    tagline: "Live bus tracking for the NES school and college buses",
    notes: [
      ["Role", "Team lead"],
      ["For", "NPS (school) and JNNCE (college), both run by NES"],
      ["Status", "Pre-launch prototype, launching January 2027"],
      ["Built with", "React Native, Expo, Google Maps API"],
    ],
    problem: [
      "Every morning, parents put their children on an NES bus and then have no way of knowing where it is, whether their child got on, or when it will reach the stop. When a bus runs late, all a parent can do is wait and worry.",
      "track NES is designed to solve that. There are two versions, one for NPS school students and one for JNNCE college students.",
    ],
    people: [
      {
        who: "Parents",
        text: "want to know their child is on the bus and when it will arrive. The app shows the bus live on a map with an ETA, and sends alerts such as when the bus starts its morning pickup.",
      },
      {
        who: "Students",
        text: "need to know when to be at the stop. Each student sees only their own bus, their stop and the expected time at every stop on the route.",
      },
      {
        who: "Drivers",
        text: "need something simple to use while on duty. They have their own interface to run the trip and mark who has boarded at each stop, including QR-based boarding.",
      },
      {
        who: "Management",
        text: "needs to see the whole fleet. I modelled JNNCE's 40-bus network with simulated trips, and an admin dashboard is planned next.",
      },
    ],
    built: [
      "Two versions of the app, for NPS and JNNCE, each with separate student and driver interfaces.",
      "Live bus position and ETA on Google Maps, with the stop list and expected times.",
      "Trip alerts, such as a notification when the bus starts its morning pickup.",
      "Boarding attendance at each stop, including QR-based boarding.",
      "JNNCE's 40-bus network modelled with simulated trips.",
    ],
    decisions: [
      "React Native with Expo, so one codebase runs on whatever phones parents, students and drivers already have.",
      "Simulated trips before live GPS, so the whole 40-bus network can be tested end to end before live phone GPS goes into the buses.",
    ],
    statusLabel: "Status",
    status: "Pre-launch prototype. Launching January 2027.",
    next: "Firebase, live phone GPS and an admin dashboard.",
    media: {
      video: {
        src: "/case-studies/jnnce-bus-app/demo.mp4",
        poster: "/case-studies/jnnce-bus-app/video-poster.jpg",
        caption: "The app in 45 seconds: live tracking, the driver's trip screen, boarding attendance and the route view.",
      },
      images: [],
    },
    links: [],
  },
  {
    id: "ghost-data-audit-agent",
    name: "Ghost Data Audit Agent",
    tagline: "Checking that deleted customer data is really gone",
    notes: [
      ["Event", "HackerRank Orchestrate 2026, a 24-hour hackathon"],
      ["Built with", "Python, SQLite, Google Gemini API, Pydantic, PyMuPDF"],
    ],
    problem: [
      "When a customer asks a company to delete their data, the deletion has to reach every copy: the main database, replicas, logs, exported PDFs and even screenshots. The task was to check this for 518 deletion requests and write an evidence-backed remediation plan for each one.",
    ],
    people: null,
    built: [
      "An agent that takes each request, finds every place the person's data lives and checks whether it is really gone.",
      "It normalised 94 evidence files in 10 formats and used bipartite matching to tie each deleted record to its owner without guessing.",
    ],
    decisions: [
      "The rules are plain Python. An audit has to give the same answer every time it runs, so identity matching, replica state and policy checks are ordinary code, not model output.",
      "Gemini does only the two jobs code can't: reading text in screenshots, and working out what a request means when it is written in another language.",
    ],
    status:
      "100% status accuracy and 96.2% step-level F1, with 100% precision, across 20 adversarial tests. A full run costs about $0.08.",
    next: null,
    media: { video: null, images: [] },
    links: [{ label: "Code on GitHub", url: "https://github.com/vishwasvishubm/ghost-data-audit-agent" }],
  },
  {
    id: "v-mitra",
    name: "V-M.I.T.R.A",
    tagline: "Virtual Mentor for Intelligent Technical and Robotics Analysis",
    notes: [
      ["Role", "Team lead, team of 4"],
      ["Built with", "ROS 2 Jazzy, Gazebo, RViz, React, FastAPI, PostgreSQL, Docker"],
    ],
    problem: [
      "V–M.I.T.R.A is a smart virtual robotics laboratory that connects an interactive learning platform with ROS 2 and simulation tools, enabling students to learn, execute, and analyze robotics experiments in a guided environment.",
    ],
    people: [
      {
        who: "Students",
        text: "learning robotics, who work through each experiment in a guided environment.",
      },
    ],
    built: [
      "Each experiment puts a step-by-step procedure next to real ROS 2 terminals and a live Gazebo view in the browser, with an AI tutor on hand.",
      "Experiments include SLAM mapping, autonomous navigation, obstacle avoidance, LiDAR integration and TurtleBot simulation, with AI-assisted debugging.",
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
          caption: "Experiment 5, obstacle avoidance. The procedure, a ROS 2 terminal and Gazebo, side by side.",
        },
      ],
    },
    links: [],
  },
];

// ── Robotics section ──────────────────────────────────────────
export const robotics = {
  intro:
    "I build with ROS 2: robot descriptions, Gazebo and RViz simulations, and tools that run them in a browser. The robot below runs a small go-to-goal controller. Click anywhere to give it a goal, or drag to set its heading.",
  vmitra: {
    summary:
      "The lab's experiments cover SLAM mapping, autonomous navigation, obstacle avoidance, LiDAR integration and TurtleBot simulation, with AI-assisted debugging when something breaks.",
    features: [
      "SLAM mapping",
      "Autonomous navigation",
      "Obstacle avoidance",
      "LiDAR integration",
      "TurtleBot simulation",
      "AI-assisted debugging",
    ],
    stack: "ROS 2 Jazzy, Python, URDF, ament_cmake, Gazebo, RViz, rosbridge, React, FastAPI, PostgreSQL, Docker, Ubuntu",
  },
  webTerminal: {
    name: "ROS 2 Web Terminal",
    summary:
      "A real Ubuntu terminal in the browser for running ROS 2. Run a launch file and the Gazebo or RViz view opens in its own tab, rendered on a headless server.",
    highlights: [
      "A real bash shell streamed over WebSockets, protected with a token.",
      "It spots ros2 launch and opens the simulation view automatically.",
      "Headless Gazebo and RViz reach the browser through Xvfb, x11vnc and noVNC.",
    ],
    stack: "React, Vite, xterm.js, Node.js, node-pty, WebSockets, noVNC, ROS 2",
  },
  reposUrl: "https://github.com/vishwasvishubm?tab=repositories&q=ROS+2",
};

// ── More projects ─────────────────────────────────────────────
export const moreProjects = [
  {
    id: "autonomous-trading-bot",
    name: "Autonomous Trading Bot",
    meta: "2nd prize, MANTHAN 2026",
    summary:
      "An explainable trading bot that reads a live Kafka stream of prices and news and places its own orders through a REST gateway. In the official pre-flight test it returned +107.9% against the market's +81.5% over 1,008 trading days on 40 stocks it had never seen.",
    stack: "Python, Kafka, REST APIs, pandas, Streamlit",
    link: { label: "Code on GitHub", url: "https://github.com/vishwasvishubm/autonomous-trading-bot" },
  },
  {
    id: "friday-os",
    name: "FRIDAY OS",
    meta: "Personal project",
    summary:
      "A small desktop assistant for Windows 11. It listens for a wake word, takes voice commands, runs tasks and automates the desktop, without a large language model running locally.",
    stack: "Python, OpenWakeWord, speech and audio processing",
    link: null,
  },
  {
    id: "classpulse",
    name: "ClassPulse",
    meta: "Personal project",
    summary:
      "Class reminders and timetables for a college. Students get reminders, a countdown to the next class and announcements, and administrators manage the schedules.",
    stack: "React, Vite, Tailwind CSS",
    link: null,
  },
  {
    id: "routex",
    name: "RouteX",
    meta: "Team lead",
    summary:
      "Group trip and expense planning. The OpenAI API helps with itineraries, Google Maps and Mapbox handle routes, and OpenWeatherMap adds the weather at each destination.",
    stack: "Python, JavaScript, Tailwind CSS, OpenAI API, Google Maps, Mapbox",
    link: null,
  },
];

// ── How I work ────────────────────────────────────────────────
export const workSteps = [
  {
    step: "Listen to users",
    text: "track NES started with what parents, students, drivers and management each needed from the buses, and those needs were different.",
  },
  {
    step: "Scope the problem",
    text: "Pick the one problem worth solving first. For track NES that was knowing where the bus is. The admin dashboard can wait.",
  },
  {
    step: "Build and ship",
    text: "Use plain code where the answer must be exact and a model only where code can't do the job, as in the Ghost Data Audit Agent.",
  },
  {
    step: "Improve from feedback",
    text: "Test against hard cases, then go back to the people using it. The audit agent was measured on 20 adversarial tests, the trading bot on 32 backtest windows.",
  },
];

// Work experience, newest first. `when` shows in the margin.
export const experience = [
  {
    role: "Robotics Workflow Intern",
    org: "ProjectX (Infinity Cloud)",
    when: "Nov 2026 – present",
    points: [
      "Worked on robotics workflows for Infinity, a cloud platform aimed at working robotics engineers.",
      "Tested development builds of the robotics environment and reported issues directly to the product team.",
      "Asked robotics engineers on Reddit and LinkedIn how they simulate and test, and what wastes their time.",
    ],
  },
];

export const leadership = [
  {
    title: "Technical team head, FOSSHACK",
    detail:
      "Led the technical side of FOSSHACK, a 36-hour FOSS United hackathon held at PES ITM, Shivamogga, and helped run the event.",
    year: "2025",
  },
  {
    title: "Team lead, V-M.I.T.R.A",
    detail: "Led a team of four to design and build the first version in three months.",
    year: "2026",
  },
];

// Competition results. `place` shows in the margin.
export const achievements = [
  {
    place: "2nd prize",
    title: "MANTHAN 2026 hackathon",
    event: "Team Tit4Tat",
    detail:
      "An autonomous, explainable trading bot working from a live Kafka price and news stream. It returned +107.9% against the market's +81.5% on 40 unseen stocks in the official pre-flight test.",
  },
  {
    place: "2nd place",
    title: "Engineering a Way Out",
    event: "State-level technical symposium, Aditya 2K24, JNNCE Shivamogga",
    detail: "An agriculture-focused solution to improve farming methods and crop growth efficiency.",
  },
  {
    place: "2nd place",
    title: "Hack-X hackathon",
    event: "MYSTERIO 6.0, JNNCE Shivamogga",
    detail: "A real-time class notification system with browser and WhatsApp alerts, built with React.",
  },
];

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
  { handle: "@ofcoursevish", url: "https://www.instagram.com/ofcoursevish" },
  { handle: "@brotechkannada", url: "https://www.instagram.com/brotechkannada" },
];

export const about = {
  paragraphs: [
    "I'm in my final year of a B.E. in Robotics and AI at JNNCE, Shivamogga, finishing in 2027. I've built AI agents, web apps, a mobile app and ROS 2 tools, and led the team on three of them.",
  ],
  // Rendered with links to the two Instagram handles in `channels`.
  channelsText: {
    before: "I post what I'm learning on Instagram at ",
    middle: ", currently a series called ZERO → ROBOT. On ",
    after: " I talk about tech, AI, and useful tips and tricks.",
  },
  languages: "English (fluent), Kannada (native), Hindi and Spanish (intermediate)",
  offTheClock: "Chess, basketball and video games",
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
