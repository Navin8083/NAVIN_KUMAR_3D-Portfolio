export const projectsData = [
  {
    id: "smart-auth-alarm-system",
    title: "Smart Authentication and Alarm System",
    shortDescription:
      "An intelligent face-recognition-based authentication and security system designed to identify authorized users and detect unauthorized access.",
    fullOverview:
      "A high-security, automated access monitoring solution engineered with computer vision and hardware triggering. The system continuously processes camera video feeds, identifies facial landmarks, compares them against an enrolled database in MongoDB, and triggers auditory and visual hardware alarms upon detecting unauthorized or unidentified personnel.",
    problemStatement:
      "Traditional keycard and manual entry checks are prone to theft, credential sharing, and human oversight. Manual surveillance rooms lack instant autonomous response when an unauthorized intruder breaches critical areas.",
    proposedSolution:
      "A dual software-hardware intelligent system that captures live camera streams, executes sub-second facial recognition using OpenCV algorithms, cross-references with authenticated user profiles, and interfaces directly with microcontrollers to sound alarms and alert security.",
    features: [
      "Face recognition using Python and OpenCV image processing",
      "Authorized face registration with multi-angle feature embedding",
      "Real-time camera monitoring with low-latency frame evaluation",
      "Unauthorized face detection with instant bounding-box alerts",
      "Visual alerts on user dashboard and auditory alarm activation via Arduino",
      "MongoDB database integration for secure credential and access logs storage"
    ],
    techStack: ["Python", "OpenCV", "MongoDB", "Arduino", "Hardware Integration", "Serial Comm"],
    contribution:
      "Architected the Python computer vision pipeline, implemented the face registration and embedding storage in MongoDB, and programmed the serial communication bridge to Arduino Uno for physical alarm triggering.",
    architecture:
      "Webcam Video Stream -> OpenCV Haar / Face Embedder -> MongoDB Vector/Credential Match -> Logic Decision -> Serial Signal -> Arduino Relay & Alarm Buzzer",
    githubUrl: "https://github.com/Navin8083",
    liveDemoUrl: null,
    badge: "AI & Embedded Security",
    metrics: ["<350ms Detection Speed", "98.2% Accurate Recognition", "Instant Hardware Trip"]
  },
  {
    id: "smart-campus-surveillance",
    title: "Smart Campus Surveillance and Guidance System",
    shortDescription:
      "A smart campus monitoring solution designed to improve campus security and provide intelligent student monitoring.",
    fullOverview:
      "An enterprise-grade distributed campus safety platform combining Spring Boot microservices, Angular responsive dashboards, Python vision analytics, and edge Raspberry Pi nodes. It automates campus gate entry/exit, recognizes students, tracks movement, and automatically flags students found roaming outside designated classrooms during active instructional hours.",
    problemStatement:
      "Expansive university campuses encounter safety vulnerabilities at boundary checkpoints and struggle with manual attendance verification, leading to unauthorized campus intrusions and unnoticed class absenteeism.",
    proposedSolution:
      "An integrated IoT and multi-tier web ecosystem where edge IoT cameras (Raspberry Pi) stream footage to Python vision services, which communicate with a central Spring Boot backend. The system notifies administrative authorities when students wander during scheduled class hours.",
    features: [
      "Automated campus entry and exit perimeter monitoring",
      "High-throughput facial recognition for students, staff, and visitors",
      "Unauthorized person detection with real-time security dashboard dispatch",
      "Centralized student, faculty, and visitor profile information management",
      "Automated smart notifications for students outside classrooms during class hours",
      "Raspberry Pi edge camera nodes with IoT sensor integration"
    ],
    techStack: ["Spring Boot", "Angular", "Python", "MongoDB", "Raspberry Pi", "IoT", "REST APIs"],
    contribution:
      "Developed the Spring Boot REST backend services, designed the MongoDB schemas for attendance and logs, integrated the Angular administration dashboard, and configured Raspberry Pi camera streaming modules.",
    architecture:
      "Edge Raspberry Pi Cameras -> Python Processing Worker -> Spring Boot REST Microservice -> MongoDB Database -> Angular Real-Time Admin Dashboard",
    githubUrl: "https://github.com/Navin8083/Smart-Campus-Surveillance-Guidance-System",
    liveDemoUrl: null,
    badge: "Enterprise IoT & Full Stack",
    metrics: ["Multi-Camera Edge Pipeline", "Full Campus Gate Sync", "Zero Manual Checkpoint Bottleneck"]
  },
  {
    id: "school-full-stack-project",
    title: "School Full Stack Management & Fee Portal",
    shortDescription:
      "A complete full-stack school web platform featuring online Razorpay fee payment verification, class management, student portals, and a session-protected admin dashboard.",
    fullOverview:
      "Built using Node.js, Express.js, MongoDB (Mongoose), and modular HTML/CSS/JS interfaces, this full-stack platform unifies public school information portals (faculty, toppers, gallery, results, PYQs, timing, uniform) with a secure online fee checkout powered by Razorpay and a session-authenticated Admin Dashboard for managing classes and real-time payment analytics.",
    problemStatement:
      "Manual school fee receipts, paper-based student records, and scattered academic updates create administrative bottlenecks and lack transparent online payment verification for parents and staff.",
    proposedSolution:
      "Designed an end-to-end Express.js server with Mongoose schemas for Class and Payment records, cryptographic HMAC verification for Razorpay orders, express-session authentication for admin operations, and XLSX spreadsheet integration.",
    features: [
      "Online student fee payment integration with Razorpay order creation & HMAC verification",
      "Session-protected Admin Dashboard (/admin) for managing classes and fee structures",
      "Real-time transaction tracking with daily ('Today') and full payment history APIs",
      "Dedicated student & parent portals: Registration, Results, Toppers, PYQs, & Gallery",
      "RESTful API endpoints for class management, catalog lookup, and result retrieval",
      "Excel spreadsheet (XLSX) parsing and MongoDB persistence via Mongoose schemas"
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Razorpay", "HTML5", "CSS3", "JavaScript"],
    contribution:
      "Built the complete Node.js & Express backend architecture, implemented Razorpay payment order creation and signature verification, configured session-based admin auth, and crafted all multi-page frontend interfaces.",
    architecture:
      "Multi-Page HTML/CSS/JS Frontend -> Express.js REST API & Session Auth -> Razorpay Verification + XLSX -> MongoDB (Class & Payment Schemas)",
    githubUrl: "https://github.com/Navin8083/New_School_Full_Stack_project",
    liveDemoUrl: null,
    badge: "Full Stack Web & Payments",
    metrics: ["Razorpay Crypto Verify", "Session Protected Admin", "MongoDB Persistence"]
  }
];
