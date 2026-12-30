import { MetadataRoute } from 'next';
import { ACADEMY_COURSES } from '@/lib/academyData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://hcgbiology.vercel.app').replace(/\/+$/, '');

  const routes = [
    '',
    '/about',
    '/teacher',
    '/courses',
    ...ACADEMY_COURSES.map((course) => `/courses/${course.slug}`),
    '/resources',
    '/fees',
    '/admissions',
    '/testimonials',
    '/contact',
    '/privacy',
    '/terms',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/courses') ? 0.9 : 0.8,
  }));
}
