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
      'AnimeSenpai pairs a fast Vercel Edge frontend with a dedicated Render Cloud backend and live AniList GraphQL integration so users can browse trending titles, filter by genre or season, and manage personal watchlists with zero clutter.',
    highlights: [
      'Live AniList GraphQL discovery catalog with instant search and filtering',
      'Personal watchlist tracker with persistent status and progress management',
      'Responsive monochrome-first UI tuned for mobile and desktop viewports',
      'Split Edge frontend (Vercel) and API backend (Render) architecture',
    ],
    liveUrl: 'https://www.animesenpai.online',
    repoUrl: 'https://github.com/PurohitBhagyesh/anime-watch-recommendation',
    tags: ['Full-Stack', 'AniList GraphQL', 'Vercel Edge', 'Render'],
    bannerSrc: '/assets/projects/animesenpai-banner.jpg',
    bannerAlt: 'AnimeSenpai — Full-Stack Anime Discovery & Watchlist Platform',
  },
];
