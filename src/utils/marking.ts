import { getExamProfile } from '../data/exams';
import { NegativeMarkingMode, Quiz } from '../types';

/**
 * Returns the exact flat negative mark deducted per wrong answer
 * for a given quiz and marking mode.
 *
 * Exam defaults (when mode === 'auto'):
 * - SSC:       -0.25 per wrong
 * - Railway:   -0.33 per wrong
 * - UP Police: -0.50 per wrong (+2 / -0.50)
 * - Bihar SSC: -1.00 per wrong (+4 / -1)
 * - CTET:       0.00 (no negative marking)
 * - Board 10/12: 0.00 (no negative marking)
 */
export function resolveNegativePenalty(
  quiz: Quiz,
  mode: NegativeMarkingMode,
  activeExamId?: string,
): number {
  if (mode !== 'auto') {
    return mode;
  }

  // If user explicitly filtered by a specific exam (e.g. Railway vs SSC),
  // apply that selected exam's official flat deduction first for shared sets.
  if (activeExamId && activeExamId !== 'all') {
    const selectedProfile = getExamProfile(activeExamId);
    if (selectedProfile) {
      return selectedProfile.defaultNegativeMarking;
    }
  }

  if (typeof quiz.negativeMarkPerQuestion === 'number') {
    return quiz.negativeMarkPerQuestion;
  }

  const primaryExam = quiz.exams?.[0];
  if (primaryExam) {
    const profile = getExamProfile(primaryExam);
    if (profile) {
      return profile.defaultNegativeMarking;
    }
  }

  return 0.25;
}

export function formatPenalty(val: number): string {
  if (val <= 0) return '0';
  if (Number.isInteger(val)) return `−${val}`;
  return `−${val.toFixed(2)}`;
}
