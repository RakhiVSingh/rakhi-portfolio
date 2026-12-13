export const profile = {
  name: "Rakhi Singh", email: "rakhivijaysingh1985@gmail.com",
  github: "https://github.com/RakhiVSingh", githubUser: "RakhiVSingh",
  linkedin: "https://www.linkedin.com/in/rakhi-singh1985",
  // Paste your free Web3Forms access key between the quotes (it is designed to be public). Get it at web3forms.com
  formKey: "c62fe8b6-4976-4675-bfb9-96b4ec42d9f0",
  resume: "/Rakhi_Singh_Resume.pdf", // put your PDF in /public with this exact name
};
export const roles = ["AI/ML Engineer", "Full-Stack Developer", "Software Developer", "Problem Solver"];
export const nav = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"];
export const pillars = [
  ["AI & Machine Learning", "CNNs, regression and ML fundamentals."],
  ["Full-Stack Development", "React front ends with Node and SQL back ends."],
  ["Problem Solving", "Breaking real problems into working software."],
  ["Continuous Learning", "Always experimenting with new tools."],
];
export const skills: Record<string, string[]> = {
  "Programming Languages": ["Python", "Java", "JavaScript", "TypeScript"],
  "Frontend": ["HTML5", "CSS3", "React.js", "Vite", "Tailwind CSS", "Context API"],
  "Backend": ["Node.js", "Express.js", "REST APIs"],
  "Databases": ["MySQL", "PostgreSQL", "Firebase", "SQL"],
  "AI & Machine Learning": ["TensorFlow", "CNN", "Regression", "ML Fundamentals", "Jupyter Notebook", "NLP Fundamentals", "Data Analytics"],
  "Developer Tools": ["Git", "GitHub", "APIs", "Streamlit", "Leaflet"],
};
export type Filter = "All" | "AI/ML" | "Web" | "Python" | "Java";
export interface Project { id: string; image: string; title: string; category: string; tags: Filter[]; desc: string; stack: string[]; features: string[]; repo?: string; live?: string; }
// Every project's GitHub button opens your profile until you add its exact repo URL, e.g.
// repo: "https://github.com/RakhiVSingh/EcoSphere". `live` (demo URL) is optional.
export const projects: Project[] = [
  { id: "prithwe", image: "/projects/prithwe.svg", title: "PrithWe: Environmental Digital Twin", category: "AI/ML · Sustainability · Full-Stack", tags: ["AI/ML", "Web"], stack: ["React", "Vite", "Supabase", "PostgreSQL", "Leaflet", "Recharts", "Open-Meteo APIs"],
    desc: "An AI-powered environmental digital twin and sustainability decision-support system, piloted for the Thane region, that helps people understand the environmental impact of development activities. It explores green cover, industrial activity, water and carbon emissions.",
    features: ["Interactive environmental dashboard", "Scenario analysis", "Spatial visualisation", "Interventions: tree plantation, rooftop solar, public transport, rainwater harvesting, waste management"] },
  { id: "fakenews", image: "/projects/fakenews.svg", title: "Fake News Detection System", category: "Python · NLP · Machine Learning", tags: ["AI/ML", "Python"], stack: ["Python", "NLP", "Machine Learning", "Streamlit"],
    desc: "An NLP-based application that accepts text, preprocesses it and classifies it as real or fake using a trained machine-learning model. Designed as a screening aid, not proof of factual accuracy.",
    features: ["Text preprocessing", "Real / fake classification", "Prediction with confidence information", "Category-oriented output"] },
  { id: "traffic", image: "/projects/traffic.svg", title: "Smart Traffic Management System", category: "Python Development", tags: ["Python"], stack: ["Python"],
    desc: "An automated traffic management project using camera-based monitoring and synchronised signal control.",
    features: ["Two-way synchronised control", "Automatic switching every 25 seconds", "Camera-based traffic monitoring", "Improved traffic coordination", "Scope for future AI/ML integration"] },
  { id: "bank", image: "/projects/bank.svg", title: "Virtual Banking System", category: "Java · Database Management", tags: ["Java"], stack: ["Java Swing", "JDBC", "MySQL"],
    desc: "A desktop banking application covering registration, account management, deposits, withdrawals, balance enquiries and transaction history.",
    features: ["User registration", "Account management", "Deposit and withdrawal", "Transaction history", "Real-time passbook", "Profile updates"] },
  { id: "quiz", image: "/projects/quiz.svg", title: "Quiz Application", category: "Frontend Development", tags: ["Web"], stack: ["HTML", "CSS", "JavaScript", "JSON"],
    desc: "A browser-based quiz with separate login and quiz pages. JavaScript handles interactions and JSON organises the quiz content.",
    features: ["Separate login and quiz pages", "JSON-driven questions"] },
  { id: "qr", image: "/projects/qr.svg", title: "QR Code Generator", category: "JavaScript · Web Development", tags: ["Web"], stack: ["JavaScript"],
    desc: "A browser-based application that takes user input and generates the matching QR code dynamically.",
    features: ["Live QR generation from input"] },
];
export const experience = [
  { title: "Front-End Development Intern, QSkill", when: "Jul to Aug 2026", pts: ["One-month virtual internship focused on learning, skill development and hands-on front-end work."] },
  { title: "Front End Developer, Zethelo (Project Work Experience)", when: "Jun to Jul 2026", pts: ["Completed two front-end projects: a Real Time Stock Screener (June 2026) and a Multi Step Loan Application Form (July 2026).", "Each certified as 15 full-time days equivalent."] },
  { title: "Full Stack Development Intern (MERN), Sapphire Infocom Pvt. Ltd.", when: "Oct to Dec 2025", pts: ["Conceptualised and developed a full-stack project using the MERN stack.", "Built key functionality across front-end and back-end development."] },
  { title: "IBM SkillsBuild Internship, CSRBOX", when: "Summer 2024", pts: ["Completed structured learning in data analytics.", "Took part in assignments and masterclasses.", "Gained exposure to data handling, visualisation and interpretation."] },
  { title: "Model Business Summit, Lokmanya Tilak College of Engineering", when: "2023", pts: ["Took part in a simulated startup environment.", "Worked on sustainability and innovation-focused solutions.", "Contributed to team-based solution development."] },
  { title: "Teaching Experience", when: "", pts: ["Taught Science and Mathematics to Class 10 students.", "Developed communication and explanation skills.", "Helped students understand academic concepts."] },
];
export const certs: { title: string; sub: string; image?: string; url?: string }[] = [
  { title: "Full Stack Internship Completion (MERN)", sub: "Sapphire Infocom Pvt. Ltd. · Oct to Dec 2025", image: "/certs/sapphire.jpg" },
  { title: "Front-End Development Internship", sub: "QSkill · Jul to Aug 2026", image: "/certs/qskill.jpg" },
  { title: "Project Work: Real Time Stock Screener", sub: "Zethelo · June 2026", image: "/certs/zethelo-stock.jpg" },
  { title: "Project Work: Multi Step Loan Application Form", sub: "Zethelo · July 2026", image: "/certs/zethelo-loan.jpg" },
  { title: "Getting Started with Artificial Intelligence", sub: "IBM SkillsBuild · Jul 2025", image: "/certs/ibm-getting-started-ai.jpg", url: "https://www.credly.com/badges/8ed757f0-c9c2-47ab-88fa-2d2b0b6653c1" },
  { title: "Introduction to Artificial Intelligence", sub: "IBM SkillsBuild · Jul 2025", image: "/certs/ibm-intro-ai.jpg" },
  { title: "Mastering the Art of Prompting", sub: "IBM SkillsBuild · Jul 2025", image: "/certs/ibm-prompting.jpg" },
  { title: "Large Language Model Basics", sub: "IBM SkillsBuild · Jul 2025", image: "/certs/ibm-llm.jpg" },
  { title: "IBM Agentic AI: From Learner to Builder", sub: "IBM SkillsBuild via CSRBOX · Jul to Aug 2025", image: "/certs/ibm-agentic.jpg" },
  { title: "Aavishkar Research Convention: Participation", sub: "SmartSense: Fall Detection Redefined for Elderly Safety · University of Mumbai, Dec 2024", image: "/certs/aavishkar.jpg" },
]; // add `image` and `url` (verification link) when you have them
