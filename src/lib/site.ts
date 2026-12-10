// Site-wide constants that are not translated: URLs, handles, and identifiers.
export const site = {
  url: 'https://appfair.org',
  catalog: 'https://appfair.net',
  email: 'contact@appfair.org',
  forums: 'https://github.com/orgs/appfair/discussions',
  rss: '/blog/rss.xml',
  social: [
    { id: 'forums', href: 'https://github.com/orgs/appfair/discussions', color: '#10B981' },
    { id: 'github', href: 'https://github.com/orgs/appfair', color: 'currentColor', me: true },
    { id: 'mastodon', href: 'https://fosstodon.org/@appfair', color: '#6364FF', me: true },
    { id: 'bluesky', href: 'https://bsky.app/profile/appfair.bsky.social', color: '#1185FE', me: true },
    { id: 'patreon', href: 'https://www.patreon.com/c/appfair', color: 'currentColor', me: true },
    { id: 'reddit', href: 'https://www.reddit.com/r/appfair/', color: '#FF4500', me: true },
    { id: 'linkedin', href: 'https://www.linkedin.com/company/appfair/', color: '#0A66C2', me: true },
    { id: 'twitter', href: 'https://x.com/@TheAppFair', color: '#1DA1F2', me: true },
    { id: 'email', href: 'mailto:contact@appfair.org', color: '#EAB308' },
    { id: 'rss', href: '/blog/rss.xml', color: '#F26522' },
  ],
  stores: [
    // Each store's badge is public/assets/badges/<locale>/<id>.svg, the store's own artwork for that
    // language. `padded` marks artwork that carries a transparent margin, which the stylesheet trims.
    { id: 'app-store', href: 'https://apps.apple.com/developer/the-app-fair-project-inc/id1638877580' },
    { id: 'play-store', href: 'https://play.google.com/store/apps/developer?id=The+App+Fair+Project' },
    { id: 'fdroid', href: 'https://appfair.cloud/fdroid/repo', padded: true },
  ],
};

/** The site's design. BaseLayout puts style/layout on <html>; HeroVisual renders the chosen graphic. */
export const design = { style: 'fairground', layout: 'split', visual: 'catalog' };

/** Option sets for the development-only design picker (DesignPicker.astro). */
export const designOptions = {
  styles: [
    { id: 'midnight', label: 'Midnight', blurb: 'Dark-first, indigo→sky gradient accents, glassy surfaces.' },
    { id: 'fairground', label: 'Fairground (default)', blurb: 'Brand blue, clean system sans.' },
    { id: 'editorial', label: 'Editorial', blurb: 'Serif display type on warm paper. Advocacy-journal feel.' },
    { id: 'civic', label: 'Civic', blurb: 'Teal accent, high contrast, squared corners. Institutional.' },
  ],
  layouts: [
    { id: 'split', label: 'Split (default)', blurb: 'Two-column hero with a catalog mock-up; alternating sections.' },
    { id: 'classic', label: 'Classic', blurb: 'Centered hero, three-column cards, stacked sections.' },
    { id: 'bold', label: 'Bold', blurb: 'Full-bleed oversized hero, floating pill nav, bento grid.' },
  ],
  visuals: [
    { id: 'catalog', label: 'Catalog (default)', blurb: 'One phone showing the catalog, the four tags pinned around it.' },
    { id: 'stacked', label: 'Stacked', blurb: 'Phone on the left, the four tags in a tidy column beside it.' },
    { id: 'duo', label: 'Duo', blurb: 'Two overlapping phones (iPhone and Android), tags in a row below.' },
    { id: 'emblem', label: 'Emblem', blurb: 'No phone: the App Fair mark in a glow, tags at the four corners.' },
  ],
};
