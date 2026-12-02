export const siteConfig = {
  name: 'Reyone Chaudhary',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.reyone.com.np').replace(/\/$/, ''),
  blog: {
    title: 'Notes on AI',
    description:
      'Writing about new AI technologies, their impact, safety, and the challenges of building with them.',
  },
};