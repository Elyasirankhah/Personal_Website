export interface Link {
  label: string;
  href: string;
}

export interface CaseSection {
  title: string;
  body: string[];
}

export interface ProjectVideo {
  youtubeId: string;
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  discipline: string;
  /** Capabilities the project demonstrates, shown as mono metadata. */
  capabilities: string[];
  year?: string;
  statement: string;
  role?: string;
  stack?: string[];
  image: string;
  imageAlt: string;
  sections: CaseSection[];
  contribution?: string[];
  videos?: ProjectVideo[];
  links: Link[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "causalens",
    title: "CausaLens",
    summary: "A workspace where a claim stays tied to the sentences that support or challenge it.",
    discipline: "Clinical evidence",
    capabilities: ["Evidence review", "Agent tools", "Synthetic cases"],
    statement:
      "A language model can answer whether a medication contributed to a symptom. CausaLens keeps that claim attached to the source sentences, and a person accepts, rejects, revises, or leaves it unresolved.",
    stack: ["Next.js", "TypeScript"],
    image: "/work/causalens.jpg",
    imageAlt:
      "CausaLens on the synthetic Medorin case, with the clinical note beside an agent-proposed claim.",
    sections: [
      {
        title: "The system",
        body: [
          "Supporting and contradicting evidence sit side by side. The recorded walkthrough uses the Medorin dizziness case: propose a claim, attach a source sentence, find an earlier note that challenges it, and stop without a clinical decision.",
          "The record is synthetic. The workspace does not diagnose or recommend treatment.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "2j_gmCl2rLk",
        title: "CausaLens WebMCP challenge demo",
        description:
          "An agent investigates the synthetic Medorin case in CausaLens: evidence for and against a claim, then a decision left unresolved.",
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/CausaLens" },
      { label: "Video", href: "https://www.youtube.com/watch?v=2j_gmCl2rLk" },
    ],
    featured: true,
  },
  {
    slug: "biolead",
    title: "BioLead",
    summary: "A workbench that calls a gene a driver, a passenger, or insufficient evidence.",
    discipline: "Causal gene prioritization",
    capabilities: ["Evidence dossiers", "Supervisor agent", "Dermatology"],
    statement:
      "BioLead separates driver, passenger, and insufficient-evidence calls for a disease and a gene list, and returns a scored dossier a scientist can challenge.",
    stack: ["Next.js", "FastAPI", "Docker"],
    image: "/work/biolead.jpg",
    imageAlt:
      "BioLead flow from a scientist’s request through evidence collection, scoring, and a dossier.",
    sections: [
      {
        title: "The system",
        body: [
          "A run retrieves evidence, extracts cards that cite a trusted host or a PubMed id, scores them, tries to falsify the leading call, and decides. Clara, the supervisor agent, can explain that chain and queue the next run, a live retrieve, or a challenge.",
          "The seeded demo compares IL4R, S100A8, and FLG in atopic dermatitis. Live mode reads Open Targets, Europe PMC, and the GWAS Catalog.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/Elyasirankhah/Biolead-AI-Agent" }],
    featured: true,
  },
  {
    slug: "agentproof",
    title: "AgentProof",
    summary: "A local map of what an AI coding agent is allowed to reach.",
    discipline: "Agent access",
    capabilities: ["Permissions", "MCP", "Local report"],
    statement:
      "AgentProof reads hooks, allow and deny rules, MCP servers, and config files, then draws the access those files actually grant.",
    stack: ["Node.js"],
    image: "/work/agentproof.gif",
    imageAlt: "AgentProof building a local report of filesystem, shell, network, and secrets access.",
    sections: [
      {
        title: "The system",
        body: [
          "One command, npx agentproof, scans the repository and the home-directory config for Claude Code, Cursor, and Codex. It writes a single HTML report on the machine. There is no account, no network call, and no model in the loop.",
          "The score covers filesystem, shell, network, and secrets. A higher score means more access. Secret values are not copied into the report.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/Elyasirankhah/Agent-Proof" }],
    featured: true,
  },
  {
    slug: "trec-rag-2026",
    title: "TREC RAG 2026",
    summary: "Retrieval and claim-pack generation for the TREC RAG 2026 track.",
    discipline: "Retrieval",
    capabilities: ["BM25", "UMBRELA", "Claim packs"],
    year: "2026",
    statement:
      "The Data Mining Lab at Yale entry for TREC RAG 2026: multi-query retrieval over ClimbMix, ensemble judging, and claim-pack answers.",
    stack: ["Python", "BM25", "UMBRELA"],
    image: "/work/trec-rag-2026.jpg",
    imageAlt: "TREC 2026 pipeline from multi-query retrieval and reranking to claim-pack generation.",
    sections: [
      {
        title: "The system",
        body: [
          "Subtask R plans several BM25 queries, fuses them, scores documents with retrieval rank and UMBRELA judges, reranks the head of the list, and cuts the run to a variable depth.",
          "Subtask RAG writes claim-pack answers from that evidence, merges them under the word budget, and repairs citations the evidence does not support. Team id DM-Lab-RAG-2026.",
        ],
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/TREC-RAG-2026" },
      { label: "Paper", href: "https://arxiv.org/abs/2611.28233" },
    ],
    featured: true,
  },
  {
    slug: "intergradai",
    title: "InterGradAI",
    summary: "An AI companion for international graduate students. It answers in more than one language, drawn from more than 2,000 university pages.",
    discipline: "Softwares",
    capabilities: ["Multilingual assistant", "Retrieval", "University pages"],
    year: "2025",
    role: "Softwares",
    statement:
      "A Flask assistant with GPT and multilingual replies, built for international graduate students and backed by pages collected from universities.",
    stack: ["Flask", "GPT", "Pinecone", "MongoDB"],
    image: "/work/intergradai.jpg",
    imageAlt: "The InterGradAI mark, a graduation cap over a small robot face.",
    sections: [
      {
        title: "The product",
        body: [
          "February to November 2025. The assistant answers in more than one language. A collection pipeline covered more than 2,000 university pages, reported at 95 percent extraction accuracy. Retrieval ran on Pinecone, with MongoDB for the pipelines around it.",
          "The Venture Development Center at UMass Boston mentored the company.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "vR8fvTE0Hus",
        title: "InterGradAI introduction",
        description: "A walkthrough of the InterGradAI assistant.",
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/InterGradAI-LLM" },
      { label: "Video", href: "https://www.youtube.com/watch?v=vR8fvTE0Hus" },
    ],
    featured: true,
  },
  {
    slug: "kallehpuk",
    title: "Kallehpuk",
    summary: "A personalized AI companion that reads EEG from a Muse 2 headset.",
    discipline: "Softwares",
    capabilities: ["EEG", "Brain signals", "Companion"],
    year: "2024–2025",
    role: "Softwares",
    statement:
      "An EEG companion. A three-person team connected GPT with an emotion model and live signals from a Muse 2 headset.",
    stack: ["GPT", "Muse 2"],
    image: "/work/kallehpuk-glasses.jpg",
    imageAlt: "The Kallehpuk glasses, with a green light along the brow.",
    sections: [
      {
        title: "The product",
        body: [
          "September 2024 to January 2025. The pipeline classified emotion and streamed brain signals from the Muse 2 SDK. A beta was released.",
          "The concept was identified as a promising startup idea in the Y Combinator ecosystem.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "rLBC190Il2M",
        title: "Kallehpuk, EEG headband series",
        description: "The Kallehpuk companion, introduced with the EEG headband.",
      },
    ],
    links: [
      { label: "Video", href: "https://www.youtube.com/watch?v=rLBC190Il2M" },
      {
        label: "Privacy policy",
        href: "https://github.com/Elyasirankhah/Kallehpuk_App_Privacy_Policy",
      },
    ],
    featured: true,
  },
  {
    slug: "sentiment-player",
    title: "Sentiment-driven media player",
    summary: "A player that turns likes, dislikes, and comments into a simulated EEG trace.",
    discipline: "Affective computing",
    capabilities: ["Sentiment", "EEG simulation", "Media player"],
    statement:
      "A Python player. Likes, dislikes, and comments are scored for sentiment, and the screen draws simulated EEG bands for that state.",
    stack: ["Python"],
    image: "/work/sentiment-player.jpg",
    imageAlt: "The media player, with like, dislike, stop, and a field for a comment.",
    sections: [
      {
        title: "The system",
        body: [
          "The player is a research interface. It does not read a headset. It predicts sentiment from the person’s actions on a video, then visualizes the frequency bands that correspond to that prediction.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "HZlMIE_1rec",
        title: "Sentiment-driven media player",
        description: "A demo of the player, the sentiment step, and the simulated EEG display.",
      },
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/Elyasirankhah/Sentiment-Driven-Media-Player-with-EEG-Simulation",
      },
      { label: "Video", href: "https://www.youtube.com/watch?v=HZlMIE_1rec" },
    ],
    featured: true,
  },
  {
    slug: "stretch-moveit",
    title: "MoveIt and the physical Stretch",
    summary: "MoveIt planning shown against the Stretch robot.",
    discipline: "Robotics",
    capabilities: ["MoveIt", "Stretch", "RViz"],
    statement: "A MoveIt plan running with the Stretch robot, with RViz open beside the simulated room.",
    stack: ["ROS", "MoveIt", "Gazebo", "RViz"],
    image: "/work/stretch-moveit.jpg",
    imageAlt: "RViz and a MoveIt terminal beside the Stretch robot in a simulated room.",
    sections: [
      {
        title: "The demo",
        body: [
          "The recording sets the MoveIt result next to the robot. Gazebo holds the room. RViz holds the robot model and the planning output.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "5C7dHh8CVeI",
        title: "MoveIt and the physical Stretch",
        description: "MoveIt planning compared with the Stretch robot.",
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/stretch_class" },
      { label: "Video", href: "https://www.youtube.com/watch?v=5C7dHh8CVeI" },
    ],
    featured: true,
  },
  {
    slug: "stretch-nav",
    title: "Navigation to a goal",
    summary: "A 2D navigation goal sent in Gazebo and watched in RViz.",
    discipline: "Robotics",
    capabilities: ["Navigation", "Gazebo", "RViz"],
    statement: "The Stretch base drives to a 2D Nav Goal, with Gazebo and RViz running together.",
    stack: ["ROS", "Gazebo", "RViz"],
    image: "/work/stretch-nav.jpg",
    imageAlt: "Gazebo and RViz during a 2D navigation goal on the Stretch robot.",
    sections: [
      {
        title: "The demo",
        body: ["A 2D Nav Goal is published in RViz. The same run is on screen in Gazebo."],
      },
    ],
    videos: [
      {
        youtubeId: "jHegIpANJMw",
        title: "Navigation to a goal",
        description: "Gazebo and RViz during a 2D navigation goal.",
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/stretch_class" },
      { label: "Video", href: "https://www.youtube.com/watch?v=jHegIpANJMw" },
    ],
    featured: true,
  },
  {
    slug: "stretch-obstacle",
    title: "Navigation around an obstacle",
    summary: "The same 2D goal, with an obstacle in the way.",
    discipline: "Robotics",
    capabilities: ["Navigation", "Obstacles", "RViz"],
    statement: "A 2D Nav Goal with an obstacle between the Stretch base and the goal, in Gazebo and RViz.",
    stack: ["ROS", "Gazebo", "RViz"],
    image: "/work/stretch-obstacle.jpg",
    imageAlt: "Gazebo and RViz during a 2D navigation goal with an obstacle.",
    sections: [
      {
        title: "The demo",
        body: [
          "The goal is the same kind of 2D Nav Goal. An obstacle sits on the path, and the run is shown in Gazebo and in the RViz map.",
        ],
      },
    ],
    videos: [
      {
        youtubeId: "76wpy5DB3bw",
        title: "Navigation around an obstacle",
        description: "Gazebo and RViz during a 2D navigation goal with an obstacle.",
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Elyasirankhah/stretch_class" },
      { label: "Video", href: "https://www.youtube.com/watch?v=76wpy5DB3bw" },
    ],
    featured: true,
  },
  {
    slug: "rehab-exoskeleton",
    title: "Rehab Exoskeleton",
    summary: "A rehabilitation exoskeleton hand that uses IMU feedback, registered as a patent in 2022.",
    discipline: "Patent",
    capabilities: ["Exoskeleton", "IMU", "Robotic hand"],
    year: "2022",
    statement:
      "A rehabilitation exoskeleton robotic hand based on IMU feedback, registered with IFIA, I.R. Iran Intellectual Property Organization.",
    stack: ["IMU"],
    image: "/work/rehab-exoskeleton.jpg",
    imageAlt: "A hand wearing the rehabilitation exoskeleton prototype on a workbench.",
    sections: [
      {
        title: "The patent",
        body: [
          "Designing a rehabilitation exoskeleton robotic hand based on IMU feedback. Elyas Irankhah, I. Bagheri, S. Alizadeh, S. Salehzehi, and M. Kamali.",
          "Registered with IFIA, I.R. Iran Intellectual Property Organization, in 2022.",
        ],
      },
    ],
    links: [],
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
