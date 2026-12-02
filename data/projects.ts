export interface StudioProject {
  id: string;
  title: string;
  description: string;
  overview: string;
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
  tags: string[];
  bannerSrc: string;
  bannerAlt: string;
}

export const PROJECTS: StudioProject[] = [
  {
    id: 'animesenpai',
    title: 'AnimeSenpai',
    description:
      'An independent, modern anime discovery catalog and personal watchlist tracker powered by the live AniList GraphQL API.',
    overview:
      'AnimeSenpai combines a fast web interface with live catalog syncing so users can browse trending titles, filter by genre or season, and manage personal watchlists with zero clutter.',
    highlights: [
      'Live anime discovery catalog with instant search and filtering',
      'Personal watchlist tracker with persistent status and progress management',
      'Responsive monochrome-first UI tuned for mobile and desktop viewports',
      'Clean, distraction-free browsing built for everyday speed',
    ],
    liveUrl: 'https://www.animesenpai.online',
    repoUrl: 'https://github.com/PurohitBhagyesh/anime-watch-recommendation',
    tags: ['Custom Web App', 'Live Catalog Search', 'Watchlist Tracker', 'Mobile-First UI'],
    bannerSrc: '/assets/projects/animesenpai-banner.jpg',
    bannerAlt: 'AnimeSenpai — Full-Stack Anime Discovery & Watchlist Platform',
  },
];
