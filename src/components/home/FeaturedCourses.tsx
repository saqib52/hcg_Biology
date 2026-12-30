import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ACADEMY_COURSES } from '@/lib/academyData';
import { ArrowRight, Check } from 'lucide-react';

export function FeaturedCourses() {
  return (
    <section className="py-20 bg-sand-dune-50/50 border-t border-b border-sand-dune-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-pine-teal-700 bg-pine-teal-50 px-3 py-1 rounded-full inline-block mb-3 border border-pine-teal-200">
              Curriculum Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-black-900 font-heading tracking-tight">
              Cambridge, Edexcel &amp; Tutoring Programmes
            </h2>
            <p className="mt-3 text-base text-ink-black-700 leading-relaxed">
              Structured programmes covering Cambridge IGCSE (0610), O Level (5090), AS &amp; A Level (9700), Edexcel IAL, Past Paper Revision, and 1-on-1 Tutoring.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-black-900 hover:text-pine-teal-700 bg-white px-5 py-2.5 rounded-full border border-sand-dune-200 shadow-xs hover:shadow transition-all"
            >
              <span>View All Course Details</span>
              <ArrowRight className="w-4 h-4 text-pine-teal-700" />
            </Link>
          </div>
        </div>

        {/* Courses Cards (2 balanced rows of 4 on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMY_COURSES.map((course) => (
            <div
              key={course.id}
              className="flex flex-col bg-white rounded-2xl border border-sand-dune-200 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Course Cover Image */}
              <div className="relative aspect-square w-full bg-[#edf0f4] overflow-hidden">
                <Image
                  src={course.coverImage}
                  alt={course.coverAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/95 text-ink-black-900 px-2.5 py-1 rounded-full shadow-xs border border-sand-dune-200">
                  {course.level}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pine-teal-700 block mb-1">
                    {course.syllabusCode}
                  </span>
                  <h3 className="text-lg font-bold font-heading text-ink-black-900 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-ink-black-700 leading-relaxed mt-2">
                    {course.shortDescription}
                  </p>

                  {/* Top Highlights */}
                  <ul className="space-y-1.5 mt-4 pt-4 border-t border-sand-dune-200">
                    {course.features.slice(0, 2).map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-ink-black-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer with Enrollment Action only */}
                <div className="pt-4 border-t border-sand-dune-200">
                  <Link
                    href={`/admissions?course=${course.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-dark-wine-800 via-[#153e5c] to-pine-teal-700 hover:opacity-95 shadow-md active:scale-[0.98] transition-all text-center"
                  >
                    <span>Enroll in this Course</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
