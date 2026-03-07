// ─── Types ────────────────────────────────────────────────────────────────────

export interface PlatformLinks {
  substack: string;
  devto: string;
  medium: string;
  hackernoon: string;
}

export interface Article {
  id: number;
  title: string;
  description: string;
  tags: string[];
  links: PlatformLinks;
}

export interface Project {
  id: string;
  type: 'github' | 'fiction' | 'community';
  title: string;
  description: string;
  url: string;
  cta: string;
  badge?: string;
}

export interface Brand {
  name: string;
  network: string;
  tagline: string;
  avatarPlaceholder: string;
  avatarImage?: string;
}

export interface SocialLinks {
  twitter: string;
  bluesky: string;
  github?: string;
  email: string;
}

export interface SiteContent {
  brand: Brand;
  articles: Article[];
  projects: Project[];
  social: SocialLinks;
}

// ─── Content Data ─────────────────────────────────────────────────────────────

export const content: SiteContent = {
  brand: {
    name: 'Burve Labs',
    network: 'Burve Broadcast Network',
    tagline: 'Writing, building, and broadcasting ideas across the internet.',
    avatarPlaceholder: 'BL',
    avatarImage: 'Logo.png', // Optional: path to avatar image in public folder
  },

  articles: [
    {
      id: 1,
      title: 'Using AI for Line Edits, Voice, and Consistency (Without Cheating)',
      description:
        'Learn a practical AI-assisted workflow for line edits, character voice, and consistency—without ghostwriting. You stay the author; AI polishes.',
      tags: ['AI', 'ChatGPT', 'Productivity', 'Writing'],
      links: {
        substack: 'https://www.burvebroadcastnetwork.co.uk/p/lab-notes-writing-with-ai-assistance',
        devto: 'https://dev.to/burvestorylab/writing-with-ai-assistance-4fj5',
        medium: 'https://medium.com/@bbn_45411/writing-with-ai-assistance-21d6b29a043b',
        hackernoon: 'https://hackernoon.com/using-ai-for-line-edits-voice-and-consistency-without-cheating',
      },
    },
    {
      id: 2,
      title: 'What Happens When Novelists Write Like Developers',
      description:
        'Storytellers can use IDEs, Git version control, and integrated AI to write more confidently, experiment safely, and keep their manuscripts flexible across formats.',
      tags: ['Writing', 'Git', 'VS Code', 'Markdown'],
      links: {
        substack: 'https://www.burvebroadcastnetwork.co.uk/p/lab-notes-writing-a-novel-the-developer',
        devto: 'https://dev.to/burvestorylab/writing-a-novel-the-developer-way-1ml',
        medium: 'https://medium.com/@bbn_45411/writing-a-novel-the-developer-way-e65534335800',
        hackernoon: 'https://hackernoon.com/what-happens-when-novelists-write-like-developers',
      },
    },
    {
      id: 3,
      title: 'LaTeX Isn’t Just for Academics—It’s a Power Tool for Novelists',
      description:
        'LaTeX isn\'t just for academia. Use custom commands to keep names, POV voices, and styled elements consistent across your manuscript, then reformat in seconds.',
      tags: ['LaTeX', 'Productivity', 'Writing', 'Devtools'],
      links: {
        substack: 'https://www.burvebroadcastnetwork.co.uk/p/lab-notes-latex-for-creative-writing',
        devto: 'https://dev.to/burvestorylab/latex-for-creative-writing-a-fiction-authors-secret-weapon-5fi',
        medium: 'https://medium.com/@bbn_45411/latex-for-creative-writing-a-fiction-authors-secret-weapon-f597151070b7',
        hackernoon: 'https://hackernoon.com/latex-isnt-just-for-academicsits-a-power-tool-for-novelists',
      },
    },
    {
      id: 4,
      title: 'A LaTeX Template for Fiction Writers That Keeps Every Draft (Original + Edited)',
      description:
        'Built for writers who want AI polish without losing the first draft—and who want formatting to just… behave.',
      tags: ['LaTeX', 'Writing', 'GitHub', 'AI'],
      links: {
        substack: 'https://www.burvebroadcastnetwork.co.uk/p/lab-notes-putting-it-all-together',
        devto: 'https://dev.to/burvestorylab/putting-it-all-together-a-latex-template-for-fiction-writers-cje',
        medium: 'https://medium.com/@bbn_45411/putting-it-all-together-a-latex-template-for-fiction-writers-1444e3ca33b6',
        hackernoon: 'https://hackernoon.com/a-latex-template-for-fiction-writers-that-keeps-every-draft-original-edited',
      },
    },
    {
      id: 5,
      title: 'Four Workflows That Turn AI Art From Random to Precise',
      description:
        'Stop settling for average AI art. Learn four workflows, from prompts to pro edits, to control composition, keep characters consistent, and boost image quality.',
      tags: ['AI Image Generation', 'Reference Images', 'Image Composition', 'Post Processing'],
      links: {
        substack: 'https://www.burvebroadcastnetwork.co.uk/p/lab-notes-you-are-doing-ai-images',
        devto: 'https://dev.to/burvestorylab/you-are-doing-ai-images-wrong-12po',
        medium: 'https://medium.com/@bbn_45411/you-are-doing-ai-images-wrong-41f1cbee6e96',
        hackernoon: 'https://hackernoon.com/four-workflows-that-turn-ai-art-from-random-to-precise',
      },
    },
  ],

  projects: [
    {
      id: 'github-template',
      type: 'github',
      title: 'Writing Project Template',
      description:
        'A structured template repository for bootstrapping new writing projects with built-in tooling.',
      url: 'https://github.com/Burve/CreativeWritingLaTeXFramework',
      cta: 'Use This Template',
      badge: 'Template',
    },
    {
      id: 'royal-road',
      type: 'fiction',
      title: 'Fiction on Royal Road',
      description:
        'Original fiction releases — serialized stories published chapter by chapter.',
      url: 'https://www.royalroad.com/profile/802029/fictions',
      cta: 'Read on Royal Road',
      badge: 'Fiction',
    },
    {
      id: 'comics',
      type: 'fiction',
      title: 'Comics on Gumroad',
      description:
        'Original comics releases — serialized and stand alone stories.',
      url: 'https://burve.app/r1/gc',
      cta: 'Get on Gumroad',
      badge: 'Comics',
    },
    {
      id: 'skool',
      type: 'community',
      title: 'Join the Community',
      description:
        'A paid community for writers and builders who want to sharpen their craft together.',
      url: 'https://www.skool.com/burve-story-lab-5890',
      cta: 'Join on Skool',
      badge: 'Community',
    },
  ],

  social: {
    twitter: 'https://x.com/burvebroadcast',
    bluesky: 'https://bsky.app/profile/www.burvebroadcastnetwork.co.uk',
    email: 'mailto:bbn@burve.co.uk',
  },
};

// Helper: get platform display name
export const platformNames: Record<keyof PlatformLinks, string> = {
  substack: 'Substack',
  devto: 'Dev.to',
  medium: 'Medium',
  hackernoon: 'Hackernoon',
};

// Helper: get platform colors (for button theming)
export const platformColors: Record<keyof PlatformLinks, { bg: string; hover: string }> = {
  substack: { bg: '#FF6719', hover: '#e55a14' },
  devto: { bg: '#0A0A0A', hover: '#1a1a1a' },
  medium: { bg: '#000000', hover: '#191919' },
  hackernoon: { bg: '#00FF00', hover: '#00cc00' },
};
