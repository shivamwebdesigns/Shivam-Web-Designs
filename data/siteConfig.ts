export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  website: string;
  linkedin: string;
  github: string;
  instagram: string;
  email: string;
  whatsapp: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  headline: string;
  supportingText: string;
  description: string;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  url: string;
  assets: {
    logoPng: string;
    favicon: string;
    bannerDesktop: string;
    bannerMobile: string;
    founderImage: string;
    socialPreview: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    location: string;
  };
  social: SocialLinks;
  navigation: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: 'ShivamWebDesigns',
  shortName: 'SWD',
  tagline: 'Web Agency',
  headline: 'MAKE YOUR NEXT DIGITAL MOVE.',
  supportingText:
    'We design and develop thoughtful digital experiences that help businesses move forward.',
  description:
    'Every move has a purpose. Every detail has a strategy. Every website has a goal. Hand-built monochrome digital flagships engineered for clarity, speed, and conversion.',
  seo: {
    title: 'ShivamWebDesigns | Custom Websites & Digital Flagships',
    description:
      'Independent web design studio crafting bespoke, sub-second websites, interactive 3D identities, and high-converting digital flagships for ambitious founders and brands.',
    ogTitle: 'ShivamWebDesigns | Digital Craftsmanship & Flagship Websites',
    ogDescription:
      'Hand-built, lightning-fast websites and 3D digital experiences engineered for credibility, speed, and growth.',
    twitterTitle: 'ShivamWebDesigns | Web Design & Engineering Studio',
    twitterDescription:
      'Bespoke websites, interactive 3D cards, and transparent packages starting at ₹999.',
  },
  url: 'https://shivamwebdesigns.devs.li',
  assets: {
    logoPng: '/assets/swd-monogram.png',
    favicon: '/assets/favicon-512.png',
    bannerDesktop: '/assets/banner-desktop.png',
    bannerMobile: '/assets/banner-mobile.png',
    founderImage: '/assets/founder-hd.jpg',
    socialPreview: '/assets/github-social-preview.png',
  },
  contact: {
    email: 'shivamwebdesigns23@gmail.com',
    phone: '+91 78619 65480',
    whatsapp: 'https://wa.me/917861965480?s=p',
    location: 'India — Serving Clients Worldwide',
  },
  social: {
    website: 'https://shivamwebdesigns.devs.li',
    linkedin: 'https://www.linkedin.com/company/shivamwebdesigns/',
    github: 'https://github.com/shivamwebdesigns',
    instagram: 'https://www.instagram.com/shivamwebdesigns/',
    whatsapp: 'https://wa.me/917861965480?s=p',
    email: 'mailto:shivamwebdesigns23@gmail.com',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Packages', href: '/packages' },
    { label: 'Founder', href: '/founder' },
    { label: 'Contact', href: '/contact' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'About Us', href: '/about' },
  ],
};
