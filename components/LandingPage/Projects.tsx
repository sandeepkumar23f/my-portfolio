"use client";
import { HoverEffect } from "../ui/card-hover-effect";

const Projects = () => {
  const projects = [
    {
      title: "ResearchDesk",
      description:
        "A full-stack multi-agent research assistant with a 4-stage pipeline (Search, Reader, Writer, Critic). LangChain/LangGraph agents use Tavily and BeautifulSoup to gather sources, Groq models write a cited markdown report, and a critic scores the output. A Node.js/Express SSE API streams live progress to a React (Vite) UI, caches repeated topics, and is containerized with Docker.",
      link: "https://researchdesk-qugn.onrender.com/",
      github: "https://github.com/sandeepkumar23f/Multi-Agent-AI-Research-System",
      tech: [
        "React",
        "Vite",
        "Express",
        "Python",
        "LangChain",
        "LangGraph",
        "Groq",
        "Tavily",
        "SSE",
        "Docker",
      ],
    },
    {
      title: "Concall Pulse",
      description:
        "An end-to-end Python pipeline that watches NSE/BSE corporate filings, detects earnings conference-call transcripts, downloads and cleans PDFs, and generates structured JSON plus Markdown summaries with Google Gemini. Persists results in SQLite and serves a FastAPI dashboard with REST and WebSocket live updates across an 8-company watchlist.",
      github: "https://github.com/sandeepkumar23f/earnings-signal-pipeline",
      tech: [
        "Python",
        "FastAPI",
        "Gemini",
        "PyMuPDF",
        "SQLite",
        "WebSockets",
        "Pydantic",
        "httpx",
      ],
    },
    {
      title: "Daily CatchUp",
      description:
        "A MERN-stack news briefing app where users search a live topic, pick a summary length, and get an AI overview with key takeaways and source links. Features JWT auth in HTTP-only cookies, MongoDB user storage, Tavily live news search, Groq structured summaries, and a same-origin Next.js API proxy for local and deployed environments.",
      link: "https://daily-catchup.onrender.com/",
      github: "https://github.com/sandeepkumar23f/Daily-CatchUp",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Express",
        "MongoDB",
        "JWT",
        "Groq",
        "Tavily",
      ],
    },
    {
      title: "CompetiX",
      description:
        "A full-stack MERN platform for coding, quiz, and typing contests with real-time leaderboards, serving nearly 100 active users at GEC Siwan technical events. Secured with JWT-based RBAC and OTP authentication, and load-tested with k6 at 1,000+ concurrent users while sustaining a <1% failure rate.",
      link: "https://quiz-arena-gecsv.onrender.com/",
      github: "https://github.com/sandeepkumar23f/Event-Management",
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT", "k6"],
    },
    {
      title: "HireReach",
      description:
        "A MERN outreach platform with bulk CSV/Excel recruiter imports and personalized cold-email campaigns. Includes a JWT-protected dashboard for campaign status and BullMQ job queues for scheduled Gmail delivery. Deployed for GEC Siwan’s Training & Placement Cell across 4+ outreach campaigns.",
      link: "https://hire-reach-web.vercel.app/",
      github: "https://github.com/sandeepkumar23f/hire-reach-webb",
      tech: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "BullMQ",
        "JWT",
      ],
    },
    {
      title: "ReviewBuddy – AI Code Reviewer",
      description:
        "An AI-driven full-stack web application that performs automated code reviews by identifying bugs, anti-patterns, performance issues, and best-practice violations. Computes time & space complexity and generates optimized production-ready code using LLM integration, with a VS Code-like Monaco editor experience.",
      link: "https://review-buddy1.onrender.com/",
      github: "https://github.com/sandeepkumar23f/review-buddy",
      tech: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "OpenAI API",
      ],
    },
    {
      title: "Expense Tracker",
      description:
        "A MERN-based expense management system featuring secure JWT authentication, CRUD operations, real-time data visualization with Recharts.js, and a responsive mobile-first UI for tracking expenses by category.",
      link: "https://track-your-expense-r8m6.onrender.com/",
      github: "https://github.com/sandeepkumar23f/Expense-Tracker",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Recharts"],
    },
  ];

  return (
    <section
      id="projects"
      className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My Projects
          </h2>
          <p className="text-lg text-white max-w-3xl mx-auto">
            Full-stack and GenAI applications I have built — from multi-agent
            research systems to production MERN platforms.
          </p>
        </div>

        <HoverEffect items={projects} />

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Want to see more of my work?</p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://github.com/sandeepkumar23f/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Visit My GitHub
              <svg
                className="ml-2 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            <a
              href="/sandeep_resume.pdf"
              download
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md shadow-sm text-blue-600 bg-white border border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Download Resume
              <svg
                className="ml-2 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M3 14a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm7-12a1 1 0 011 1v7.586l2.293-2.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L9 10.586V3a1 1 0 011-1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
