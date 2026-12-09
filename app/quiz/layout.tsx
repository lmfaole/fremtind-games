import type { ReactNode } from "react";
import { Page } from "@/ui/Page";

// Gamle URL-er (`/quiz/…`) er bare omdirigeringer, men deler utseendet med de nye.
const QuizLayout = ({ children }: { children: ReactNode }) => <Page>{children}</Page>;

export default QuizLayout;
