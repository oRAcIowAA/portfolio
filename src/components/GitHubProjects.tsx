import { GitHubRepo } from "@/types";
import GitHubProjectsClient from "./GitHubProjectsClient";

const GITHUB_USERNAME = "oRAcIowAA";

const STATIC_PROJECTS: GitHubRepo[] = [
  {
    id: 1,
    name: "CASURECO2ITASSETS",
    full_name: "oRAcIowAA/CASURECO2ITASSETS",
    description: "An advanced IT asset tracking and management system built for CASURECO II. Tracks the entire lifecycle of computers, printers, and network devices, including branches, department assignments, maintenance logs, and QR code integration.",
    html_url: "https://github.com/oRAcIowAA/CASURECO2ITASSETS",
    homepage: null,
    language: "PHP",
    stargazers_count: 12,
    forks_count: 4,
    topics: ["Laravel", "MySQL", "Livewire", "QR Codes", "Asset Tracking", "Bootstrap"],
    fork: false,
    updated_at: "2024-02-10T10:30:00Z",
    created_at: "2024-02-10T10:30:00Z",
    open_issues_count: 0,
    visibility: "public",
    screenshots: [
      "/casureco-screenshots/Screenshot 2026-07-16 021310.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021339.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021354.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021402.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021413.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021421.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021430.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021438.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021451.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021458.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021512.png",
      "/casureco-screenshots/Screenshot 2026-07-16 021527.png"
    ]
  },
  {
    id: 2,
    name: "FureverCare",
    full_name: "oRAcIowAA/FureverCare",
    description: "Veterinary Management and Pet Care Mobile Application built with Flutter. Handles medical records, appointment scheduling, automated SMS reminders (via Semaphore API), and clinic messaging to connect vets and pet owners.",
    html_url: "",
    homepage: null,
    language: "Dart",
    stargazers_count: 10,
    forks_count: 2,
    topics: ["Flutter", "Dart", "Mobile Application", "Veterinary Management", "SMS Automation", "Capstone Project"],
    fork: false,
    updated_at: "2024-05-15T08:00:00Z",
    created_at: "2024-05-15T08:00:00Z",
    open_issues_count: 0,
    visibility: "public",
    paperUrl: "/furevercare capstone pt.pdf"
  },
  {
    id: 3,
    name: "JumpQuest",
    full_name: "oRAcIowAA/JumpQuest",
    description: "An interactive, educational platformer game built as a Capstone project designed to teach logic, basic programming fundamentals, and algorithmic thinking concepts using engaging level designs and game mechanics.",
    html_url: "",
    homepage: null,
    language: "C#",
    stargazers_count: 8,
    forks_count: 1,
    topics: ["Unity", "C#", "Game Design", "Educational Games", "Logic Building", "Game Development", "Capstone Project"],
    fork: false,
    updated_at: "2023-11-20T12:00:00Z",
    created_at: "2023-11-20T12:00:00Z",
    open_issues_count: 0,
    visibility: "public",
    paperUrl: "/Jumpquest game paper.pdf",
    screenshots: [
      "/jumpquest-screenshots/Screenshot 2025-11-25 132537.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132544.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132628.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132635.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132641.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132734.png",
      "/jumpquest-screenshots/Screenshot 2025-11-25 132756.png"
    ]
  },
  {
    id: 4,
    name: "ssc-automated-email-sender",
    full_name: "oRAcIowAA/ssc-automated-email-sender",
    description: "Automated Email Sender System built for Supreme Student Council members using n8n workflow automation and webhooks to send scheduled announcements, meeting reminders, and event updates to registered members.",
    html_url: "",
    homepage: null,
    language: "PHP",
    stargazers_count: 6,
    forks_count: 1,
    topics: ["n8n", "Webhooks", "PHP", "MySQL", "Email Automation"],
    fork: false,
    updated_at: "2024-07-01T14:20:00Z",
    created_at: "2024-07-01T14:20:00Z",
    open_issues_count: 0,
    visibility: "public",
    screenshots: [
      "/ssc-screenshots/photo_2026-07-16_02-40-26.jpg",
      "/ssc-screenshots/photo_2026-07-16_02-40-39.jpg",
      "/ssc-screenshots/photo_2026-07-16_02-40-51.jpg",
      "/ssc-screenshots/photo_2026-07-16_02-41-05.jpg"
    ]
  }
];

export default function GitHubProjects() {
  return <GitHubProjectsClient repos={STATIC_PROJECTS} username={GITHUB_USERNAME} />;
}
