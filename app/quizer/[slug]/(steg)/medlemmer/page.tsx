"use client";
import { ButtonGroup } from "@/quiz/ButtonGroup";
import { Flex } from "@fremtind/jokul/flex";
import { Button } from "@fremtind/jokul/button";
import { NavLink } from "@fremtind/jokul/nav-link";
import { TextInput } from "@fremtind/jokul/text-input";
import { Title } from "@fremtind/jokul/typography";
import { useRouter } from "next/navigation";
import { type FormEventHandler, useEffect, useState } from "react";
import { canPickContacts, pickContacts } from "@/contacts/picker";
import styles from "@/quiz/QuestionPage.module.scss";
import { QuizGate } from "@/quiz/QuizGate";
import { readMembers, readPreviousMembers, saveMembers } from "@/quiz/storage";
import { useCompletedRedirect } from "@/quiz/useCompletedRedirect";
import { useQuiz } from "@/quiz/useQuiz";

const MAX_MEMBERS = 4;

// Medlemmene er ikke et spørsmål i quizen. Tomme felt ignoreres.
const MembersPageForm = () => {
    const router = useRouter();
    const { slug } = useQuiz();
    useCompletedRedirect(slug);
    const [members, setMembers] = useState<string[]>([""]);
    const [canPick, setCanPick] = useState(false);

    useEffect(() => {
        setCanPick(canPickContacts());
        const stored = readMembers(slug);
        const initial = (stored.length > 0 ? stored : readPreviousMembers()).slice(0, MAX_MEMBERS);
        setMembers(initial.length > 0 ? initial : [""]);
    }, [slug]);

    // Valgte kontakter fyller tomme felt først, deretter nye, opp til maks antall.
    const fromContacts = async () => {
        const names = (await pickContacts(true)).map(({ name }) => name).filter(Boolean);
        setMembers((current) => {
            const filled = current.filter((member) => member.trim());
            const merged = [...filled, ...names.filter((name) => !filled.includes(name))];
            return (merged.length > 0 ? merged : [""]).slice(0, MAX_MEMBERS);
        });
    };

    const update = (index: number, value: string) =>
        setMembers((current) => current.map((member, i) => (i === index ? value : member)));

    const add = () => setMembers((current) => [...current, ""].slice(0, MAX_MEMBERS));

    const submit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        saveMembers(slug, members.map((member) => member.trim()).filter(Boolean));
        router.push(`/quizer/${slug}/1/`);
    };

    return (
        <>
            <Flex className={styles.header}>
                <NavLink back href={`/quizer/${slug}/lag/`}>
                    Lagnavn
                </NavLink>
            </Flex>
            <Flex as="form" direction="column" gap="m" className={styles.form} onSubmit={submit}>
                <Title as="h1" size="l">
                    Hvem er med på laget?
                </Title>
                {canPick && (
                    <Button
                        type="button"
                        variant="secondary"
                        className={styles.pick}
                        onClick={fromContacts}
                    >
                        Hent fra kontakter
                    </Button>
                )}
                {members.map((member, index) => (
                    <TextInput
                        key={index}
                        label={`Person ${index + 1}`}
                        value={member}
                        name="medlem"
                        autoComplete="on"
                        onChange={(event) => update(index, event.target.value)}
                    />
                ))}
                <ButtonGroup
                    className={styles.actions}
                    mainAction={{ type: "submit", children: "Start quizen" }}
                    secondaryAction={
                        members.length < MAX_MEMBERS
                            ? { type: "button", children: "Legg til person", onClick: add }
                            : undefined
                    }
                />
            </Flex>
        </>
    );
};

const MembersPage = () => (
    <QuizGate>
        <MembersPageForm />
    </QuizGate>
);

export default MembersPage;
