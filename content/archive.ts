import { projects, type Role } from "./projects";

type Entry = [title: string, repo: string, summary: string, roles: Role[]];

const additional: Entry[] = [
  ["Go Load Balancer", "load-balancer", "Performance-aware request distribution in Go.", ["Backend", "Distributed Systems"]],
  ["Enveda CASMI", "Enveda-CASMI-2026---Molecule-ID-From-Mass-Spectra", "Molecular candidate ranking from observed mass spectra.", ["ML Research"]],
  ["Table Retrieval", "tables-retrival-rag", "Retrieve relevant tables as context for text-to-SQL.", ["AI / GenAI", "ML Research"]],
  ["Resumable Conversation", "Caygnus-Product-Engineering-Challenge", "Realtime conversations with a decoupled server lifecycle and client reconnection.", ["Backend", "Distributed Systems", "Full Stack"]],
  ["DomainVision", "DomainVision", "Real-time gesture classification and augmented reality effects.", ["AI / GenAI", "ML Research"]],
  ["Counselling Tutor", "Counselling-Tutor", "Career discovery and guided counselling workflows.", ["Full Stack", "Frontend"]],
  ["JoinEasy", "Full-Stack-Student-Group-Assignment-Management-System", "Academic group assignments and submission management.", ["Full Stack", "Backend"]],
  ["Secure Group Chat", "GRP-CHAT", "Real-time group messaging with cryptographic integrity checks.", ["Backend", "Distributed Systems"]],
  ["AI Résumé Analyzer", "AI-RESUME-ANALYZER", "Résumé review and feedback in a web application.", ["AI / GenAI", "Full Stack"]],
  ["Subscription Tracker", "subscription-tracker", "Subscription CRUD and renewal reminders through an API.", ["Backend"]],
  ["Pond Planner", "AI-POND-PLANNER", "Geospatial analysis for pond catchment planning.", ["Backend"]],
  ["BookUrDevEvents", "Book-ur-dev-events", "Developer event discovery and booking.", ["Full Stack"]],
  ["CP Tracker", "cp-tracker", "Early competitive programming profile tracker.", ["Frontend"]],
  ["DSA Visualizer", "DSA-VIZ", "Interactive visualization of data structures and algorithms.", ["Frontend", "SWE"]],
  ["Data Structures & Algorithms", "DSA", "C++ practice implementations and algorithm exercises.", ["SWE"]],
  ["Intern Jobs Finder", "INTERN-JOBS-FINDER", "Workflow automation for discovering internship listings.", ["Backend"]],
  ["DayNight Pilot", "NOT-AN-SIMPLE-TODO", "Career workflow dashboard and integrations.", ["AI / GenAI", "Full Stack"]],
  ["Movie Search", "MOVIE-SEARCH-APP", "Movie discovery and search interface.", ["Frontend"]],
  ["Pop-ups", "pop-ups", "Desktop overlay and animated audio companion.", ["Frontend", "SWE"]],
  ["Remote Control", "remote-control", "Phone-to-laptop wireless controller.", ["SWE", "Distributed Systems"]],
  ["Change Desk", "switch-change-desk", "Policy-aware workflow for reviewing operational changes.", ["AI / GenAI", "SWE"]],
  ["Monad Hackathon", "monad-hackathon", "Hackathon project with contracts and supporting applications.", ["Full Stack", "Backend"]],
  ["Global Impact Intelligence", "vibe-trading", "Interactive global impact intelligence dashboard.", ["Frontend", "Full Stack"]],
  ["Warrant Siege", "warrant-siege", "Verification harness for action gateway safety invariants.", ["SWE", "Backend"]],
  ["RepoMedic Demo Repository", "repomedic-demo-repo", "Test fixture repository for RepoMedic’s verification demo.", ["SWE"]],
  ["Programming Exercises", "BASIC_FUN-PROJECTS", "Small games, utilities and Python practice projects.", ["SWE"]],
  ["Lab 15", "lab-15", "Coursework with shell scripts, plots and a LaTeX report.", ["SWE"]],
  ["All Forms (fork)", "all_forms", "Collection of HTML form examples.", ["Frontend"]],
  ["GitStartedWithUs (fork)", "GitStartedWithUs", "Practice project for making a first open-source contribution.", ["Frontend", "SWE"]],
  ["Product Engineering Challenge (fork)", "product-engineer-ps", "Challenge workspace with client and server components.", ["Full Stack", "Backend"]],
];

export const archive = [
  ...projects.map(({ title, repo, summary, roles, slug }) => ({ title, repo, summary, roles, slug })),
  ...additional.map(([title, repo, summary, roles]) => ({ title, repo, summary, roles, slug: undefined })),
];

export function filterArchive(query: string, role: Role | "") {
  const words = query.toLowerCase().trim().split(/\s+/);
  return archive.filter(item => {
    const text = [item.title, item.repo, item.summary, ...item.roles].join(" ").toLowerCase();
    return (!role || item.roles.includes(role)) && words.every(word => text.includes(word));
  });
}
