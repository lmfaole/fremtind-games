import type { ReactNode } from "react";
import { Page } from "@/ui/Page";

// Felles ramme for lag, medlemmer, spørsmål og resultat. Quizens egen forside ligger utenfor
// gruppen, siden den har eget bannerbilde.
const StepLayout = ({ children }: { children: ReactNode }) => <Page>{children}</Page>;

export default StepLayout;
