import { siteUrl } from '@/lib/seo';

// /robots.txt: todo el portafolio público es indexable.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
