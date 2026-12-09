"use client";
import { Accordion, ExpandablePanel } from "@fremtind/jokul/expander";
import { Flex } from "@fremtind/jokul/flex";
import { ListItem, OrderedList } from "@fremtind/jokul/list";
import { SummaryTable, SummaryTableRow } from "@fremtind/jokul/summary-table";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useState } from "react";
import { fetchStats, track, type Stats } from "@/analytics";
import { QuestionStats } from "@/analytics/QuestionStats";
import { formatPoints, pointsFor, sumPoints } from "@/quiz/answers";
import { LinkButtonGroup } from "@/quiz/LinkButtonGroup";
import styles from "./page.module.scss";
import { readAnswers, readCompleted, saveCompleted } from "@/quiz/storage";
import { useQuiz } from "@/quiz/useQuiz";

const formatAnswer = (answer: string | number | string[]) =>
    Array.isArray(answer) ? answer.join(", ") : String(answer);

const ResultPage = () => {
    const { slug, questions, sections } = useQuiz();
    const [score, setScore] = useState<number>();
    const [answers, setAnswers] = useState<Record<string, string[]>>({});
    const [stats, setStats] = useState<Stats | null>(null);

    useEffect(() => {
        // Et fullført resultat ligger varig i localStorage. Ellers leses svarene fra økten, og
        // låses først når alle spørsmålene har et svar (også tomt, fra «Hopp over»).
        const completed = readCompleted(slug);
        const answers = completed ?? readAnswers(slug);
        setAnswers(answers);
        const points = sumPoints(questions, answers);
        setScore(points);

        if (!completed && questions.every((question) => question.id in answers)) {
            saveCompleted(slug, answers);
            track("quiz_finished", { quiz: slug, score: points, total: questions.length });
        }

        // Statistikk er kosmetikk: feil gir null og ingenting vises.
        let cancelled = false;
        fetchStats().then((result) => {
            if (!cancelled) setStats(result);
        });
        return () => {
            cancelled = true;
        };
    }, [slug, questions]);

    return (
        <Flex direction="column" gap="m" className={styles.page}>
            <Title as="h1" size="xl">
                {score === undefined
                    ? "Regner ut resultatet …"
                    : `Du fikk ${formatPoints(score)} av ${questions.length} poeng`}
            </Title>
            {score !== undefined && (
                <SummaryTable
                    caption="Poeng per seksjon"
                    header={["Seksjon", "Poeng"]}
                    body={sections.map((section) => {
                        const inSection = questions.filter(
                            (question) => question.section === section.id,
                        );
                        return (
                            <SummaryTableRow
                                key={section.id}
                                header={section.title}
                                content={`${formatPoints(sumPoints(inSection, answers))} av ${inSection.length}`}
                            />
                        );
                    })}
                    footer={
                        <SummaryTableRow
                            header="Totalt"
                            content={`${formatPoints(score)} av ${questions.length}`}
                        />
                    }
                />
            )}
            <Title as="h2" size="m">
                Fasit
            </Title>
            <Accordion outlined>
                {sections.map((section) => {
                    const inSection = questions.filter(
                        (question) => question.section === section.id,
                    );

                    return (
                        <ExpandablePanel key={section.id}>
                            <ExpandablePanel.Header>{section.title}</ExpandablePanel.Header>
                            <ExpandablePanel.Content>
                                <OrderedList className={styles.answers}>
                                    {inSection.map((question) => (
                                        <ListItem key={question.id}>
                                            <Text subdued>{question.question}</Text>
                                            <Text>
                                                Ditt svar:{" "}
                                                {formatAnswer(answers[question.id] ?? []) ||
                                                    "Ikke besvart"}
                                            </Text>
                                            <Text>Fasit: {formatAnswer(question.answer)}</Text>
                                            {(() => {
                                                const earned = pointsFor(
                                                    question,
                                                    answers[question.id] ?? [],
                                                );
                                                return earned > 0 && earned < 1 ? (
                                                    <Text>Delpoeng: {formatPoints(earned)}</Text>
                                                ) : null;
                                            })()}
                                            <QuestionStats
                                                question={question}
                                                value={answers[question.id] ?? []}
                                                stats={stats?.[question.id]}
                                            />
                                        </ListItem>
                                    ))}
                                </OrderedList>
                            </ExpandablePanel.Content>
                        </ExpandablePanel>
                    );
                })}
            </Accordion>
            <LinkButtonGroup bottom main={{ href: "/", label: "Til forsiden" }} />
        </Flex>
    );
};

export default ResultPage;
