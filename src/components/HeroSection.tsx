import { ArrowRight, PlayCircle } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  totalTextbooks: number;
  totalChapters: number;
  totalQuestions: number;
  totalVideos: number;
  onBrowseNotes: () => void;
  onWatchVideos: () => void;
}

export function HeroSection({
  totalTextbooks,
  totalChapters,
  totalQuestions,
  totalVideos,
  onBrowseNotes,
  onWatchVideos,
}: HeroSectionProps) {
  const summaryStats = [
    {
      value: `${totalTextbooks}`,
      label: 'MSCERT Textbooks',
      detail: 'Science, Algebra, Geometry, History, Geography, English, Hindi & Marathi',
    },
    {
      value: `${totalChapters}`,
      label: 'Chapter Notes',
      detail: 'Definitions, laws, formulas, distinctions & exam reasons',
    },
    {
      value: `${totalQuestions}`,
      label: 'Important Questions',
      detail: 'Board-pattern 2, 3 & 4 mark questions with model answers',
    },
    {
      value: `${totalVideos}`,
      label: 'Playable Video Lectures',
      detail: 'Embedded YouTube chapter explainers & full playlists',
    },
  ];

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-blue-700 mb-3">
              Maharashtra State Board · Standard IX (English Medium)
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.14] [text-wrap:balance] max-w-2xl mb-4">
              Every Class 9 Textbook Note, Key Question, and Video Lecture in One Desk
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-7">
              Built directly around the MSCERT Balbharati Class 9 syllabus. Revise complete chapter-wise textual notes, test yourself on 15 high-priority board-pattern questions, and watch chapter explanations without leaving the page.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBrowseNotes}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Explore Textual Notes
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onWatchVideos}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <PlayCircle className="w-4 h-4 text-blue-700" />
                Watch Video Lectures
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_mscert_study_1795681571063.jpg"
                alt="MSCERT Standard IX textbooks, geometry compass, and neat study journal on an oak desk"
                fallbackTitle="MSCERT Class 9 Study Desk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column syllabus summary strip below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {stat.label}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
