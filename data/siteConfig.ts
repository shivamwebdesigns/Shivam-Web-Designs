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
    'Founder-led web design and development studio in India building custom, responsive websites and fast Next.js experiences for ambitious businesses worldwide.',
  seo: {
    title: 'Custom Web Design Studio in India | ShivamWebDesigns',
    description:
      'Founder-led web design studio in India creating custom, responsive websites and fast Next.js experiences. Transparent website packages start at ₹999.',
    ogTitle: 'ShivamWebDesigns | Web Design & Development Studio',
    ogDescription:
      'Custom websites and Next.js development from an independent, founder-led studio in India. Packages from ₹999.',
    twitterTitle: 'Custom Web Design Studio in India | ShivamWebDesigns',
    twitterDescription:
      'Founder-led custom web design and development in India. Responsive, high-performance websites with transparent pricing.',
  },
  url: 'https://shivamwebdesigns.online',
  assets: {
    logoPng: '/assets/swd-monogram.png',
    favicon: '/assets/favicon-512.png',
    bannerDesktop: '/assets/banner-desktop.png',
    bannerMobile: '/assets/banner-mobile.png',
    founderImage: '/assets/founder.jpg',
    socialPreview: '/assets/github-social-preview.png',
  },
  contact: {
    email: 'shivamwebdesigns23@gmail.com',
    phone: '+91 78619 65480',
    whatsapp: 'https://wa.me/917861965480?s=p',
    location: 'India — Serving Clients Worldwide',
  },
  social: {
    website: 'https://shivamwebdesigns.online',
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
