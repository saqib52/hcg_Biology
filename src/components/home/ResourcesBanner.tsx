import React from 'react';
import Link from 'next/link';
import { FileText, ArrowRight, Eye, Download, CheckCircle2 } from 'lucide-react';
import { PAST_PAPERS_ARCHIVE } from '@/lib/resourcesData';

export function ResourcesBanner() {
  const paperCount = PAST_PAPERS_ARCHIVE.length;

  return (
    <section className="py-12 bg-white border-b border-sand-dune-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#0c2340] via-[#153e5c] to-[#35605A] text-white p-7 sm:p-10 shadow-lg border border-blue-400/25 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Free Student Resource Library</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-white">
              Past Papers &amp; Exam Resources
            </h2>

            <p className="text-sm text-slate-200 leading-relaxed">
              Browse <strong>{paperCount}</strong> Cambridge 9700 past papers directly on our website with instant search, paper/variant filters, and in-page reading — no redirects.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-200">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-emerald-300" /> In-page PDF preview
              </span>
              <span className="flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5 text-blue-200" /> Direct download
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" /> Zero external redirects
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-shrink-0">
            <Link
              href="/resources"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-dark-wine-900 bg-white hover:bg-slate-100 shadow-md transition-all active:scale-[0.98]"
            >
              <FileText className="w-4 h-4 text-pine-teal-700" />
              <span>Open Past Papers Library</span>
              <ArrowRight className="w-4 h-4 text-dark-wine-900" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
