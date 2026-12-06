export type MediaKind = "Presentation" | "Recording" | "Interview" | "Tutorial" | "Demonstration";

export interface Video {
  id: string;
  /** YouTube video ID. Without it, the entry renders as an empty frame. */
  youtubeId?: string;
  title: string;
  kind: MediaKind;
  duration?: string;
  description: string;
  related?: { label: string; href: string }[];
  featured?: boolean;
  draft?: boolean;
}

export interface Story {
  id: string;
  title: string;
  outlet: string;
  date: string;
  author?: string;
  href: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  quote?: string;
}

export const videos: Video[] = [
  {
    id: "vr-cat-tbi",
    youtubeId: "KxL7X9fVSXE",
    title: "Predicting the Presence of Pediatric Traumatic Brain Injury Using VR and ML",
    kind: "Presentation",
    duration: "3:00",
    description:
      "UMass Lowell Student Symposium, 14 March 2024. With advisors Kelilah Wolkowicz and Jiabin Shen. Fifty-four children — 24 with traumatic brain injury and 30 with orthopedic injury — completed a virtual-reality cognitive assessment. A decision tree, logistic regression, and k-nearest neighbors classified injury status. Reported accuracy was 70%, 63%, and 65%.",
    related: [{ label: "YouTube", href: "https://www.youtube.com/watch?v=KxL7X9fVSXE" }],
    featured: true,
  },
];

export const stories: Story[] = [
  {
    id: "bartlett-tic-tac-toe",
    title: "Games Developed by UML Students Get Kids Excited about AI",
    outlet: "UMass Lowell News",
    date: "24 April 2023",
    author: "Brooke Coupal",
    href: "https://www.uml.edu/news/stories/2023/ai-tools-bartlett-school.aspx",
    image: "/media/tic-tac-toe.jpg",
    imageAlt: "First-grade students learn about AI by playing tic-tac-toe.",
    summary:
      "As a mechanical engineering Ph.D. candidate, Elyas Irankhah wrote a Python tic-tac-toe game with three AI opponents, including an unbeatable player named Chris. Students in grades 1–8 played it at the Bartlett Community Partnership School in Lowell, in a course taught by Fred Martin.",
    quote:
      "Kids can develop problem-solving and critical thinking skills by playing the tic-tac-toe AI game. They learn to analyze the game board, predict their opponent’s moves and make smart decisions to win.",
  },
];

export const featuredVideo = videos.find((video) => video.featured) ?? videos[0];
