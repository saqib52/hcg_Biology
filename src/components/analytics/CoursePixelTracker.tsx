'use client';

import { useEffect, useRef } from 'react';
import { trackMetaEvent } from '@/lib/metaPixel';

interface CoursePixelTrackerProps {
  courseId: string;
  title: string;
  syllabusCode: string;
  pricePkr: number | null;
}

export function CoursePixelTracker({
  courseId,
  title,
  syllabusCode,
  pricePkr,
}: CoursePixelTrackerProps) {
  const trackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (trackedIdRef.current === courseId) return;
    trackedIdRef.current = courseId;

    trackMetaEvent('ViewContent', {
      content_ids: [courseId],
      content_type: 'product',
      content_name: title,
      content_category: syllabusCode,
      ...(pricePkr !== null ? { value: pricePkr, currency: 'PKR' } : {}),
    });
  }, [courseId, title, syllabusCode, pricePkr]);

  return null;
}
