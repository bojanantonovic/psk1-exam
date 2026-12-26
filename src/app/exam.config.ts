import { ExamConfig } from './exam-config.model';

export const EXAM: ExamConfig = {
  badge: "PSK I",
  badgeColor: "#8a3f99",
  title: "Professional Scrum with Kanban I",
  questionCount: 45,
  timeLimitMinutes: 60,
  passMark: 0.85,
  formats: "multiple choice, multiple answer and true/false questions",
  questionCounts: [15, 30, 45],
  timeLimits: [0, 15, 30, 60],
  tip: "Sixty minutes for 45 questions leave time to think: many questions describe a situation – interpret it with the Scrum Guide and the Kanban Guide for Scrum Teams.",
  colophon: "Independent practice app, not affiliated with or endorsed by Scrum.org. Questions written for this app; explanations draw on «The Scrum Guide» (2020) by Ken Schwaber and Jeff Sutherland, licensed CC BY-SA 4.0, and on «The Kanban Guide for Scrum Teams».",
};
