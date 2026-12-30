import { NextResponse } from 'next/server';
import { ACADEMY_CONFIG, ACADEMY_COURSES } from '@/lib/academyData';

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = configured || 'https://hcgbiology.vercel.app';
  return base.replace(/\/+$/, '');
}

export async function GET() {
  const siteUrl = getSiteUrl();

  // Meta Commerce Manager requires a valid numeric price for every catalog item.
  // Courses marked "Contact for fee" (pricePkr === null) are excluded until priced.
  const pricedCourses = ACADEMY_COURSES.filter(
    (course): course is typeof course & { pricePkr: number } => course.pricePkr !== null
  );

  const itemsXml = pricedCourses
    .map((course) => {
      const link = `${siteUrl}/courses/${course.slug}`;
      const imageLink = `${siteUrl}${course.coverImage}`;
      const description = `${course.shortDescription} ${course.teachingMode}. Syllabus: ${course.syllabusCode}.`;
      const price = `${course.pricePkr.toFixed(2)} PKR`;

      return [
        '    <item>',
        `      <g:id>${escapeXml(course.id)}</g:id>`,
        `      <g:title>${escapeXml(course.title)}</g:title>`,
        `      <g:description>${escapeXml(description)}</g:description>`,
        '      <g:availability>in stock</g:availability>',
        '      <g:condition>new</g:condition>',
        `      <g:price>${escapeXml(price)}</g:price>`,
        `      <g:link>${escapeXml(link)}</g:link>`,
        `      <g:image_link>${escapeXml(imageLink)}</g:image_link>`,
        `      <g:brand>${escapeXml(ACADEMY_CONFIG.name)}</g:brand>`,
        `      <g:product_type>${escapeXml(`Online Biology Courses > ${course.board}`)}</g:product_type>`,
        `      <g:custom_label_0>${escapeXml(course.level)}</g:custom_label_0>`,
        `      <g:custom_label_1>${escapeXml(course.board)}</g:custom_label_1>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">',
    '  <channel>',
    `    <title>${escapeXml(`${ACADEMY_CONFIG.name} - Course Catalog`)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml('IGCSE, O Level, AS Level, and A Level Biology programmes (Cambridge & Edexcel).')}</description>`,
    itemsXml,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
