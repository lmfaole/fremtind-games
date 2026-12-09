// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Card, CardImage } from "@fremtind/jokul/card";
import { Flex } from "@fremtind/jokul/flex";
import { Link } from "@fremtind/jokul/link";
import { ListItem, UnorderedList } from "@fremtind/jokul/list";
import { Select } from "@fremtind/jokul/select";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useState } from "react";
import { brands, readBrand, setBrand } from "@/brand";
import { formatPoints } from "@/quiz/answers";
import { readScore } from "@/quiz/score";
import { formatQuizTime, type QuizStatus, quizStatus } from "@/quiz/status";
import { quizzes } from "@/quizzes";
import { tools } from "@/tools";
import { Hero } from "@/ui/Hero";
import styles from "./page.module.scss";

const Home = () => {
    const [brand, setBrandState] = useState("");
    // Fullført resultat finnes bare i nettleseren, så det leses etter hydrering.
    const [scores, setScores] = useState<Record<string, number | null>>({});

    // Klokka finnes bare i nettleseren, så åpningstider vurderes etter hydrering. Til da er kort
    // for quizer med tidsrom nøytrale i stedet for å vise en tilstand som kan være feil.
    const [statuses, setStatuses] = useState<Record<string, QuizStatus>>({});

    useEffect(() => {
        setStatuses(Object.fromEntries(quizzes.map((quiz) => [quiz.slug, quizStatus(quiz)])));
        setBrandState(readBrand());
        setScores(Object.fromEntries(quizzes.map((quiz) => [quiz.slug, readScore(quiz)])));
    }, []);

    return (
        <div className={styles.page}>
            <Hero title="Fremtind games" image="/fjell.jpg" imagePosition="center 65%">
                <Text size="l">Quizer om Norge og Sveriges popkultur og historie.</Text>
            </Hero>
            <main className={`${styles.bar} ${styles.main}`}>
                <section aria-labelledby="quizer">
                    <Title as="h2" size="l" id="quizer" className={styles.sectionTitle}>
                        Quizer
                    </Title>
                    <UnorderedList className={styles.list}>
                        {quizzes.map((quiz) => {
                            const score = scores[quiz.slug] ?? null;
                            const status = statuses[quiz.slug];
                            const hasWindow = quiz.opens !== undefined || quiz.closes !== undefined;
                            // Fullført quiz viser alltid resultatet. Ellers kan bare en åpen quiz startes.
                            const blocked = score === null && hasWindow && status !== "open";
                            const href = `/quizer/${quiz.slug}/`;

                            const content = (
                                <>
                                    <CardImage
                                        src={quiz.image}
                                        alt={quiz.imageAlt}
                                        className={styles.image}
                                    />
                                    <Flex direction="column" gap="xs">
                                        <Title as="h3" size="m">
                                            {quiz.title}
                                        </Title>
                                        <Text size="s" subdued>
                                            {quiz.questions.length} spørsmål
                                        </Text>
                                        {score !== null && (
                                            <Text>
                                                <strong>
                                                    {formatPoints(score)} av {quiz.questions.length}{" "}
                                                    poeng
                                                </strong>
                                            </Text>
                                        )}
                                        {blocked && status === "upcoming" && quiz.opens && (
                                            <Text>
                                                <strong>Åpner {formatQuizTime(quiz.opens)}</strong>
                                            </Text>
                                        )}
                                        {blocked && status === "closed" && (
                                            <Text>
                                                <strong>Stengt</strong>
                                            </Text>
                                        )}
                                    </Flex>
                                </>
                            );

                            return (
                                <ListItem key={quiz.slug} className={styles.item}>
                                    {blocked ? (
                                        <Card
                                            padding="m"
                                            className={`${styles.card} ${styles.disabled}`}
                                            aria-disabled="true"
                                        >
                                            {content}
                                        </Card>
                                    ) : (
                                        <Card
                                            as="a"
                                            href={href}
                                            padding="m"
                                            className={styles.card}
                                        >
                                            {content}
                                        </Card>
                                    )}
                                </ListItem>
                            );
                        })}
                    </UnorderedList>
                </section>
                <section aria-labelledby="verktoy">
                    <Title as="h2" size="l" id="verktoy" className={styles.sectionTitle}>
                        Verktøy
                    </Title>
                    <UnorderedList className={styles.list}>
                        {tools.map((tool) => (
                            <ListItem key={tool.slug} className={styles.item}>
                                <Card as="a" href={tool.href} padding="m" className={styles.card}>
                                    <Flex direction="column" gap="xs">
                                        <Title as="h3" size="m">
                                            {tool.title}
                                        </Title>
                                        <Text size="s" subdued>
                                            {tool.description}
                                        </Text>
                                    </Flex>
                                </Card>
                            </ListItem>
                        ))}
                    </UnorderedList>
                </section>
            </main>
            <footer className={styles.footer}>
                <Flex
                    direction="column"
                    gap="s"
                    className={`${styles.bar} ${styles.footerContent}`}
                >
                    <Select
                        label="Velg merkevare"
                        width="100%"
                        value={brand}
                        items={brands.map(({ value, label }) => ({ value, label }))}
                        onChange={(event) => {
                            setBrandState(event.target.value);
                            setBrand(event.target.value);
                        }}
                    />
                    <Text size="s" subdued>
                        <Link href="/personvern/">Personvern</Link>
                    </Text>
                </Flex>
            </footer>
        </div>
    );
};

export default Home;
