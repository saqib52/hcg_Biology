import { Hero } from '@/components/home/Hero';
import { FeaturedCourses } from '@/components/home/FeaturedCourses';
import { ResourcesBanner } from '@/components/home/ResourcesBanner';
import { LearningExperience } from '@/components/home/LearningExperience';
import { TeacherProfileSection } from '@/components/home/TeacherProfileSection';
import { FeeSection } from '@/components/home/FeeSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { AdmissionCTA } from '@/components/home/AdmissionCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <ResourcesBanner />
      <LearningExperience />
      <TeacherProfileSection />
      <FeeSection />
      <TestimonialsSection />
      <AdmissionCTA />
    </>
  );
}
