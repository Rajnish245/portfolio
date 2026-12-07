export const projects = [
    {
        id: 'exam-platform',
        title: "Exam Evaluation System",
        date: "Jun'25 - Nov'25",
        img: "/project1.jpg",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "GenAI"],
        description: "Gen-AI enabled exam platform featuring automated delivery and 30-sec autosave.",
        fullDescription: "AI-assisted subjective grading system that cuts manual evaluation time by 70%. Implemented secure RBAC and real-time monitoring with Socket.IO powering 100+ concurrent exam sessions.",
        liveHref: "https://ai-based-exam-evaluation-system.vercel.app/",
        codeHref: "#"
    },
    {
        id: 'mymusic',
        title: "My Music",
        date: "Sept'24 - Feb'25",
        img: "/project2.jpg",
        tech: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
        description: "Full-stack mood-based music streaming platform with personalized playlists.",
        fullDescription: "Implemented dynamic mood-based playlist generation and YouTube-based song uploads. Features a responsive in-browser music player and secure authentication.",
        liveHref: "https://music-streaming-pearl.vercel.app/",
        codeHref: "#"
    },
    {
        id: 'taskflow',
        title: "TaskFlow – AI-Powered Kanban Task Manager",
        date: "Sept'26 - Nov'26",
        img: "/mern.jpg",
        tech: ["React 18", "Redux Toolkit", "Node.js", "Express", "MongoDB", "JWT", "Mistral AI"],
        description: "Full-stack Kanban task manager with secure authentication, per-user boards, drag-and-drop task management and AI-powered task breakdown.",
        fullDescription: "Users can create and manage boards and tasks, move tasks between Kanban columns with optimistic Redux updates and automatic rollback on API failure, and search or filter tasks. The Mistral AI integration turns a goal into 4–6 editable subtasks that users can add as real tasks. Authentication uses JWT, passwords are hashed, and API requests are rate-limited.",
        roleImpact: "Designed and built the React/Vite client and Express API with MongoDB persistence. Implemented JWT-protected routes, per-user data isolation, task and board CRUD, optimistic drag-and-drop updates with rollback, debounced search and priority filtering, and server-side Mistral AI task breakdown. The AI-generated suggestions remain editable before being saved as regular tasks.",
        liveHref: "https://client-nine-gamma-37.vercel.app",
        codeHref: "https://github.com/Rajnish245/taskflow"
    }
];
