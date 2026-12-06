export interface NavItem {
  href: string;
  label: string;
}

export interface Profile {
  label: string;
  href: string;
}

export const site = {
  name: "Elyas Irankhah",
  credential: "Ph.D.",
  role: "AI Research Scientist & Applied AI Engineer",
  affiliation: {
    title: "Postdoctoral Associate",
    institution: "Yale School of Medicine",
    location: "New Haven, CT",
  },
  summary:
    "My work focuses on machine learning, large language models, AI agents, retrieval systems, and statistical learning, with experience across the entire AI development lifecycle, from research and experimentation to application development.",
  email: "Elyas.irankhah@yale.edu",
  resume:
    "https://yaleedu-my.sharepoint.com/:b:/g/personal/elyas_irankhah_yale_edu/IQBSsrr9mCuSTKSheVn6b3O2AXhZPMciR6V8bRfODxkyS3c?e=f0JeHi",
  portrait: {
    src: "/portrait/elyas.jpg",
    width: 414,
    height: 452,
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Projects" },
    { href: "/publications", label: "Publications" },
    { href: "/experience", label: "Experience" },
    { href: "/media", label: "Media" },
    { href: "/contact", label: "Contact" },
  ] satisfies NavItem[],
  profiles: [
    { label: "GitHub", href: "https://github.com/Elyasirankhah" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/elyas-irankhah" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=Erg664sAAAAJ&hl=en" },
    { label: "ORCID", href: "https://orcid.org/0000-0001-7168-3898" },
    { label: "Yale", href: "https://medicine.yale.edu/profile/elyas-irankhah/" },
  ] satisfies Profile[],
  /** Set once a public channel exists; the YouTube link is hidden until then. */
  youtube: undefined as string | undefined,
} as const;

export const fullName = `${site.name}, ${site.credential}`;

export function allProfiles(): Profile[] {
  return site.youtube
    ? [...site.profiles, { label: "YouTube", href: site.youtube }]
    : [...site.profiles];
}
