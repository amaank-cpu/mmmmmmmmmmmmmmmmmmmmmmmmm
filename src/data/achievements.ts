import { AchievementBadge } from '../types/curriculum';
import { TEXTBOOKS } from './textbooks';

export interface AchievementProgressInput {
  revisedChapterIds: string[];
  bookmarkedChapterIds: string[];
  masteredQuestionIds: number[];
  personalNotesCount: number;
  studyDays: string[];
  studyMinutes?: number;
}

export function computeAchievements(
  input: AchievementProgressInput
): AchievementBadge[] {
  const revisedCount = input.revisedChapterIds.length;
  const masteredCount = input.masteredQuestionIds.length;
  const notesAndPinsCount =
    input.bookmarkedChapterIds.length + input.personalNotesCount;
  const activeDaysCount = input.studyDays.length;
  const studyMinutes = input.studyMinutes ?? 0;

  const hasCompletedAnyBook = TEXTBOOKS.some(
    (book) =>
      book.chapters.length > 0 &&
      book.chapters.every((ch) => input.revisedChapterIds.includes(ch.id))
  );

  // Frequent Reviewer unlocks at 5+ chapters revised, 3+ study days, or 25+ Pomodoro study minutes
  const reviewerUnlocked =
    revisedCount >= 5 || activeDaysCount >= 3 || studyMinutes >= 25;
  const reviewerCurrent = Math.min(
    5,
    Math.max(revisedCount, activeDaysCount, Math.floor(studyMinutes / 5))
  );

  // Chapter Master unlocks at 10+ chapters revised OR completing all chapters in any textbook
  const masterUnlocked = revisedCount >= 10 || hasCompletedAnyBook;

  return [
    {
      id: 'first-step',
      title: 'First Step',
      description: 'Revise your first MSCERT Class 9 chapter',
      unlocked: revisedCount >= 1,
      progressCurrent: Math.min(1, revisedCount),
      progressTarget: 1,
      progressLabel: `${Math.min(1, revisedCount)}/1 ch`,
    },
    {
      id: 'frequent-reviewer',
      title: 'Frequent Reviewer',
      description: 'Revise 5 chapters, log 25 study mins, or study on 3 days',
      unlocked: reviewerUnlocked,
      progressCurrent: reviewerUnlocked ? 5 : reviewerCurrent,
      progressTarget: 5,
      progressLabel: reviewerUnlocked
        ? 'Completed'
        : `${revisedCount}/5 ch · ${studyMinutes}/25m`,
    },
    {
      id: 'chapter-master',
      title: 'Chapter Master',
      description: 'Revise 10 chapters or complete all chapters in any textbook',
      unlocked: masterUnlocked,
      progressCurrent: masterUnlocked ? 10 : Math.min(10, revisedCount),
      progressTarget: 10,
      progressLabel: hasCompletedAnyBook
        ? 'Full textbook done'
        : `${Math.min(10, revisedCount)}/10 ch`,
    },
    {
      id: 'question-ace',
      title: 'Question Ace',
      description: 'Master at least 5 of the 15 important board questions',
      unlocked: masteredCount >= 5,
      progressCurrent: Math.min(5, masteredCount),
      progressTarget: 5,
      progressLabel: `${Math.min(5, masteredCount)}/5 Qs`,
    },
    {
      id: 'board-exam-ready',
      title: 'Board Exam Ready',
      description: 'Master all 15 curated MSCERT board-pattern questions',
      unlocked: masteredCount >= 15,
      progressCurrent: Math.min(15, masteredCount),
      progressTarget: 15,
      progressLabel: `${Math.min(15, masteredCount)}/15 Qs`,
    },
    {
      id: 'active-note-taker',
      title: 'Active Note-Taker',
      description: 'Pin chapters or save 3 study reminders in your desk',
      unlocked: notesAndPinsCount >= 3,
      progressCurrent: Math.min(3, notesAndPinsCount),
      progressTarget: 3,
      progressLabel: `${Math.min(3, notesAndPinsCount)}/3 saved`,
    },
  ];
}
