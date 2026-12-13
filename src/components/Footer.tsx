import { TEXTBOOKS } from '../data/textbooks';
import { SubjectId } from '../types/curriculum';
import { WorkspaceView } from './SidebarNav';

interface FooterProps {
  onSelectSubject: (subjectId: SubjectId) => void;
  onChangeView: (view: WorkspaceView) => void;
}

export function Footer({ onSelectSubject, onChangeView }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-150">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-sm">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
              Balbharati Std IX
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Direct-access Class 9 Maharashtra State Board learning hub with textual notes across all 8 textbooks, 15 important questions, and playable video lectures.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="col-span-2 sm:col-span-2">
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-3">Textbooks</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-slate-600 dark:text-slate-400">
                {TEXTBOOKS.map((book) => (
                  <li key={book.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSubject(book.id)}
                      className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 text-left cursor-pointer"
                    >
                      {book.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-3">Workspace</p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onChangeView('dashboard')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    Dashboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onChangeView('subjects')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    My Subjects
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onChangeView('questions')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    15 Important Questions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onChangeView('videos')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    Video Library
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onChangeView('progress')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    360° Progress
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>MSCERT Standard IX Curriculum · No Login Required</span>
          <span>Prepared for daily study, unit test prep, and semester revision</span>
        </div>
      </div>
    </footer>
  );
}
