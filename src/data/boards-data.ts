import type { BoardEntity } from "@/entities/board.ts";

export const boardsData: BoardEntity[] = [
  {
    id: 1,
    title: "Sprint Tasks",
    description:
      "A board to keep track of the team's work during each sprint. Tasks move from To Do through In Progress until they reach Done.",
    color: "blue",
    lists: [
      {
        id: 1,
        title: "🔜 To Do",
        description: "",
        items: [
          {
            id: 1,
            title: "Implement Landing Page",
            description: "Build hero, features, and footer for marketing site.",
            dueDate: "2025-09-20",
          },
          {
            id: 2,
            title: "Implement Search Page",
            description: "Create search UI and data fetching for results page.",
            dueDate: "2025-09-27",
          },
          {
            id: 3,
            title: "Navbar Component",
            description:
              "Reusable navigation with responsive menu and active states.",
            dueDate: null,
          },
          {
            id: 4,
            title: "Toaster Provider",
            description:
              "Global toast notifications with variants and queueing.",
            dueDate: null,
          },
          {
            id: 5,
            title: "Carousel Component",
            description: "Image slider with autoplay and swipe gestures.",
            dueDate: null,
          },
          {
            id: 6,
            title: "User API",
            description: "Define CRUD endpoints and types for users.",
            dueDate: null,
          },
        ],
      },
      {
        id: 2,
        title: "🔨 Doing",
        description: "",
        items: [
          {
            id: 7,
            title: "Root Layout",
            description: "Scaffold shell, header, and main content regions.",
            dueDate: null,
          },
          {
            id: 8,
            title: "Icon Component",
            description: "Generic icon wrapper with size and color props.",
            dueDate: null,
          },
          {
            id: 9,
            title: "Authentication",
            description: "Login, register, and session handling with tokens.",
            dueDate: "2025-09-18",
          },
          {
            id: 10,
            title: "Design Landing Page",
            description: "Wireframe and UI kit for landing sections.",
            dueDate: "2025-09-22",
          },
        ],
      },
      {
        id: 3,
        title: "🎉 Done",
        description: "",
        items: [
          {
            id: 11,
            title: "Find a Good Name for the Project",
            description: "Brainstorm and shortlist memorable names.",
            dueDate: null,
          },
          {
            id: 12,
            title: "Setup Frontend Project",
            description: "Initialize project with Vite, TS, and ESLint.",
            dueDate: null,
          },
          {
            id: 13,
            title: "Setup Backend Project",
            description: "Set up service skeleton and folder structure.",
            dueDate: null,
          },
          {
            id: 14,
            title: "Typography",
            description: "Type scale and font pairing established.",
            dueDate: null,
          },
          {
            id: 15,
            title: "Colors",
            description: "Color palette and semantic tokens added.",
            dueDate: null,
          },
          {
            id: 16,
            title: "Setup API Connection",
            description: "HTTP client and base URL configured.",
            dueDate: null,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Content Calendar",
    description:
      "Plan and manage posts, blogs, or videos ahead of time. Items flow from Idea to Draft and finally to Published for a smooth content pipeline.",
    color: "green",
    lists: [
      {
        id: 4,
        title: "💡 Idea",
        description: "",
        items: [
          {
            id: 17,
            title: "September blog ideas",
            description: "Collect topics for September posts.",
            dueDate: null,
          },
          {
            id: 18,
            title: "Q4 video series concept",
            description: "Outline theme and episode ideas.",
            dueDate: null,
          },
          {
            id: 19,
            title: "Interview guest shortlist",
            description: "List potential guests and contact info.",
            dueDate: "2025-10-01",
          },
          {
            id: 20,
            title: "SEO pillar topics",
            description: "Define 3-5 pillar pages to target.",
            dueDate: null,
          },
        ],
      },
      {
        id: 5,
        title: "✍️ Draft",
        description: "",
        items: [
          {
            id: 21,
            title: "How to use our Kanban app",
            description: "Write first draft with screenshots.",
            dueDate: null,
          },
          {
            id: 22,
            title: "Newsletter #12",
            description: "Draft copy and CTA.",
            dueDate: null,
          },
          {
            id: 23,
            title: "YouTube script: Productivity tips",
            description: "Script intro and key points.",
            dueDate: "2025-09-25",
          },
        ],
      },
      {
        id: 6,
        title: "📢 Published",
        description: "",
        items: [
          {
            id: 24,
            title: "Blog: Getting started guide",
            description: "Published on docs and blog.",
            dueDate: null,
          },
          {
            id: 25,
            title: "Tweet thread: Release notes",
            description: "Posted with visuals.",
            dueDate: null,
          },
          {
            id: 26,
            title: "Case study: Team Alpha",
            description: "Edited and live on site.",
            dueDate: null,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Personal Goals",
    description: "Organize personal or professional goals into small tasks.",
    color: "yellow",
    lists: [
      {
        id: 7,
        title: "🔜 To Do",
        description: "",
        items: [
          {
            id: 27,
            title: "Set weekly fitness plan",
            description: "Plan 3 workouts and stretch sessions.",
            dueDate: null,
          },
          {
            id: 28,
            title: "Read one book",
            description: "Choose title and reading schedule.",
            dueDate: null,
          },
          {
            id: 29,
            title: "Start savings tracker",
            description: "Set monthly goal and sheet.",
            dueDate: null,
          },
          {
            id: 30,
            title: "Learn TypeScript generics",
            description: "Study patterns and practice tasks.",
            dueDate: "2025-10-05",
          },
        ],
      },
      {
        id: 8,
        title: "🔨 Doing",
        description: "",
        items: [
          {
            id: 31,
            title: "Morning routine",
            description: "Track wake time and journaling.",
            dueDate: null,
          },
          {
            id: 32,
            title: "Online course: React",
            description: "Complete hooks and context modules.",
            dueDate: null,
          },
          {
            id: 33,
            title: "Meal prep",
            description: "Prepare lunches for weekdays.",
            dueDate: null,
          },
        ],
      },
      {
        id: 9,
        title: "🎉 Done",
        description: "",
        items: [
          {
            id: 34,
            title: "Declutter workspace",
            description: "Clean desk and organize cables.",
            dueDate: null,
          },
          {
            id: 35,
            title: "Set personal OKRs",
            description: "Define 3 objectives for the quarter.",
            dueDate: null,
          },
          {
            id: 36,
            title: "Plan weekend hike",
            description: "Choose trail and invite friends.",
            dueDate: null,
          },
        ],
      },
    ],
  },
];
