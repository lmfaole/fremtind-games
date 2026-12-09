import type { Quiz } from "./types";

// Omtrent et halvt minutt per spørsmål for et lag som diskuterer svaret.
const SECONDS_PER_QUESTION = 30;

/** Omtrentlig tid i hele fem minutter, minst fem. Brukes på forsiden og quizens forside. */
export const estimatedMinutes = (quiz: Pick<Quiz, "questions">) =>
    Math.max(5, Math.round((quiz.questions.length * SECONDS_PER_QUESTION) / 60 / 5) * 5);
