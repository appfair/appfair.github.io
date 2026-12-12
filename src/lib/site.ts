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
    { id: 'app-store', href: 'https://apps.apple.com/developer/id1638877580' },
    { id: 'play-store', href: 'https://play.google.com/store/apps/developer?id=The+App+Fair+Project' },
    { id: 'fdroid', href: 'https://appfair.cloud/fdroid/repo', padded: true },
  ],
};

/** The site's design. BaseLayout puts style/layout on <html>; HeroVisual renders the chosen graphic. */
export const design = { style: 'fairground', layout: 'split', visual: 'catalog' };

/** Development and locally built comparison copies can switch design without deploying it. */
export const showDesignPicker = import.meta.env.DEV || process.env.APPFAIR_DESIGN_PICKER === '1';

export const designOptions = {
  styles: ['midnight', 'fairground', 'cyanotype', 'editorial', 'civic'],
  layouts: ['split', 'classic', 'bold'],
  visuals: ['catalog', 'stacked', 'duo', 'emblem'],
};
