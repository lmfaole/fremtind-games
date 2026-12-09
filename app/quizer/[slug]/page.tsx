// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import {
    DescriptionDetail,
    DescriptionList,
    DescriptionTerm,
} from "@fremtind/jokul/description-list";
import { Text } from "@fremtind/jokul/typography";
import { useEffect, useState } from "react";
import { formatPoints } from "@/quiz/answers";
import { estimatedMinutes } from "@/quiz/duration";
import { LinkButtonGroup } from "@/quiz/LinkButtonGroup";
import { readScore } from "@/quiz/score";
import { formatQuizTime, quizStatus, type QuizStatus } from "@/quiz/status";
import { hasStarted } from "@/quiz/storage";
import { useQuiz } from "@/quiz/useQuiz";
import { Hero } from "@/ui/Hero";
import styles from "./page.module.scss";

interface State {
    status: QuizStatus;
    score: number | null;
    started: boolean;
}

// Quizens egen forside: beskrivelse og start, med quizens eget bilde øverst. Tilstanden
// (åpningstid, fullført, påbegynt) finnes bare i nettleseren, så den leses etter hydrering og
// den statiske HTML-en viser aldri en knapp som kan være feil.
const QuizHome = () => {
    const quiz = useQuiz();
    const [state, setState] = useState<State>();

    useEffect(() => {
        setState({
            status: quizStatus(quiz),
            score: readScore(quiz),
            started: hasStarted(quiz.slug),
        });
    }, [quiz]);

    const completed = state?.score != null;
    const canStart =
        state !== undefined && !completed && (state.status === "open" || state.started);

    // Uten tilstand (før hydrering) eller når quizen ikke kan startes, vises ingen handlingsknapp.
    const primary =
        state === undefined
            ? undefined
            : completed
              ? { href: `/quizer/${quiz.slug}/resultat/`, label: "Se resultatet ditt" }
              : canStart
                ? {
                      href: `/quizer/${quiz.slug}/lag/`,
                      label: state.started ? "Fortsett quizen" : "Start quizen",
                  }
                : undefined;

    return (
        <main className={styles.page}>
            <Hero
                title={quiz.title}
                image={quiz.heroImage}
                imagePosition={quiz.heroImagePosition}
                back={{ href: "/", label: "Alle quizer" }}
            >
                <Text size="l">{quiz.description}</Text>
                <DescriptionList alignment="horizontal" separators>
                    <DescriptionTerm>Spørsmål</DescriptionTerm>
                    <DescriptionDetail>{quiz.questions.length}</DescriptionDetail>
                    <DescriptionTerm>Tid</DescriptionTerm>
                    <DescriptionDetail>Ca. {estimatedMinutes(quiz)} minutter</DescriptionDetail>
                    <DescriptionTerm>Seksjoner</DescriptionTerm>
                    <DescriptionDetail>
                        {quiz.sections.map((section) => section.title).join(", ")}
                    </DescriptionDetail>
                </DescriptionList>
                {completed && (
                    <Text>
                        <strong>
                            Du fikk {formatPoints(state.score ?? 0)} av {quiz.questions.length}{" "}
                            poeng
                        </strong>
                    </Text>
                )}
                {state && !completed && !canStart && state.status === "upcoming" && quiz.opens && (
                    <Text>Åpner {formatQuizTime(quiz.opens)}.</Text>
                )}
                {state && !completed && !canStart && state.status === "closed" && quiz.closes && (
                    <Text>Stengte {formatQuizTime(quiz.closes)}.</Text>
                )}
                {primary && <LinkButtonGroup main={primary} />}
            </Hero>
        </main>
    );
};

export default QuizHome;
