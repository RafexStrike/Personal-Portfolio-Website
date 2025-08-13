export const projects = [
  {
    id: 1,
    name: "SuckOverflow",
    slug: "suckoverflow",
    briefDescription: "Full-stack MERN forum application with advanced features like authentication, role-based access, and membership system.",
    image: "https://i.postimg.cc/jdpWRjbn/suck-overflow-Gemini-Generated-Image-3vm7863vm7863vm7.png",
    liveSite: "https://assignment-12-cf373.web.app/",
    serverApi: "https://assignment-12-server-side-public.onrender.com/",
    clientGithub: "https://github.com/RafexStrike/SuckOverflow-Clinet/blob/main/README.md",
    fullDescription: [
      "Full-stack MERN forum app: post questions, comments, votes, tags.",
      "MongoDB + Express + React + Node.",
      "JWT authentication, Firebase social login, role-based routing (users, members, admins).",
      "Bronze/gold membership badges (Stripe for payments).",
      "Features: tag search, upvote/downvote, comments, reporting system, admin moderation, announcements, My Profile / Dashboard.",
      "Uses TanStack Query for GET requests, Tailwind + daisyUI, Vite."
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TanStack Query",
      "Firebase Auth",
      "Tailwind CSS",
      "DaisyUI",
      "Stripe"
    ],
    challenges: "Security around reports & auth, pagination tuning, membership UX.",
    improvements: "Further tests & performance work, enhanced security measures, improved pagination system."
  },
  {
    id: 2,
    name: "Eventment",
    slug: "eventment",
    briefDescription: "A dynamic platform connecting event finders with organizers, featuring group management and role-based access.",
    image: "https://i.postimg.cc/CMD5mgDF/enetment-Gemini-Generated-Image-9ljq9c9ljq9c9ljq.png",
    liveSite: "https://eventment-assignment11.web.app/",
    clientGithub: "https://github.com/RafexStrike/Assignment-11_Client?tab=readme-ov-file",
    fullDescription: [
      "A dynamic platform connecting event finders with organizers.",
      "Email & Google login, create/join hobby groups, role-specific private routes, date-based join validation.",
      "Dark/light mode toggle, Lottie animations, responsive UI."
    ],
    techStack: [
      "React",
      "Firebase Auth",
      "Tailwind CSS",
      "DaisyUI",
      "Lottie Animations"
    ],
    challenges: "Group search UX, analytics implementation",
    improvements: "Better ticketing system, push notifications, enhanced analytics"
  },
  {
    id: 3,
    name: "DocTalk",
    slug: "doctalk",
    briefDescription: "Frontend React application for exploring doctor profiles and managing appointments with an intuitive interface.",
    image: "https://i.postimg.cc/50jSVYgB/doc-talk-2-Gemini-Generated-Image-ovuejqovuejqovue.png",
    liveSite: "https://chimerical-sundae-dbf35d.netlify.app/",
    clientGithub: "https://github.com/RafexStrike/DocTalk--A-React-Application-for-booking-doctors--Frontend-only",
    fullDescription: [
      "Frontend React app to explore doctor profiles, fees, availability; book/cancel appointments.",
      "Clean responsive UI, search & appointment flows, time slot handling."
    ],
    techStack: [
      "React",
      "Tailwind CSS",
      "DaisyUI"
    ],
    challenges: "Time slot management, appointment scheduling logic",
    improvements: "Add backend & persistence, real booking integrations, authentication & user dashboards"
  }
];
