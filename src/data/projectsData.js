// NOTE: Replace these sample entries with GenZTech Studios' actual projects
// and each team member's real responsibilities.
// `memberId` maps directly to `id` in src/data/teamData.js.

export const projectsData = [
  {
    id: "sample-project-1",
    isSample: false,
    title: "Project — Team Portfolio & Collaboration Platform",
    category: "Web",
    status: "Completed",
    summary:
      "Official web platform built by our student engineering team to showcase real-world projects, individual member contributions, and technical learning.",
    description:
      "Designed and developed collaboratively by GenZTech Studios members to organize Working and Supporting teams, document technical skills, and highlight project-level engineering contributions.",
    image: "/logo.png",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/sharavanan07122006",
    liveUrl: "https://genztechstudios.com",
    contributors: [
      {
        memberId: 1,
        responsibility: "Frontend architecture, React component structure & state management",
        techUsed: ["React", "Tailwind CSS", "Framer Motion"],
      },
      
    ],
  },
  {
    id: "sample-project-2",
    isSample: false,
    title: "An Intelligent and Resilient Public Safety Infrastructure Platform",
    category: "Full Stack",
    status: "Prototype",
    summary:"A centralized GIS-based CCTV registry and camera availability platform that helps emergency responders discover nearby working cameras across disconnected government departments."
    ,
    description:
      "This platform brings together Python FastAPI REST APIs, a PostgreSQL relational camera registry, a React.js and Google Maps GIS dashboard, and real-time camera availability monitoring in a unified public-safety prototype.",
    image: "/logo.png",
    technologies: ["React", "Python", "FastAPI REST APIs", "PostgreSQL"],
    githubUrl: "",
    liveUrl: "",
    contributors: [
      {
        memberId: 1,
        responsibility: "Full-stack integration & interactive dashboard views",
        techUsed: ["React", "Google Maps API", "FastAPI REST APIs"],
      },
      {
        memberId: 2,
        responsibility: "Implemented AI for camera registry and availability monitoring",
        techUsed: ["Python","Data Analytics"],
      },
      {
        memberId: 3,
        responsibility: "Trained Module for Camera Availability Prediction",
        techUsed: ["Python", "Data Analytics"],
      },
      {
        memberId: 6,
        responsibility: "Helped with database design and API endpoints for camera registry",
        techUsed: ["PostgreSQL", "FastAPI REST APIs"],
      },
      {
        memberId: 5,
        responsibility: "Helped in Research and Development of the project",
        techUsed: ["Research", "Data Analytics"],
      },
    ],
  },
];