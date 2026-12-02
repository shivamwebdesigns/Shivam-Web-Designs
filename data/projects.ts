export interface StudioProject {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
  tags: string[];
  bannerSrc: string;
  bannerAlt: string;
}

export const PROJECTS: StudioProject[] = [
  {
    id: 'animesenpai',
    eyebrow: 'Full-Stack Discovery Platform',
    title: 'AnimeSenpai',
    description:
      'An independent, modern anime discovery catalog and personal watchlist tracker powered by the live AniList GraphQL API.',
    liveUrl: 'https://www.animesenpai.online',
    repoUrl: 'https://github.com/PurohitBhagyesh/anime-watch-recommendation',
    tags: ['Full-Stack', 'AniList GraphQL', 'Vercel Edge', 'Render'],
    bannerSrc: '/assets/projects/animesenpai-banner.jpg',
    bannerAlt: 'AnimeSenpai — Full-Stack Anime Discovery & Watchlist Platform',
  },
];
