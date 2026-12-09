// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Button } from "@fremtind/jokul/button";
import { Chip } from "@fremtind/jokul/chip";
import { FileInput } from "@fremtind/jokul/file-input";
import { Flex } from "@fremtind/jokul/flex";
import { ChevronDownIcon } from "@fremtind/jokul/icon";
import { Image } from "@fremtind/jokul/image";
import { List, ListItem } from "@fremtind/jokul/list";
import { Logo } from "@fremtind/jokul/logo";
import { Menu, MenuItem } from "@fremtind/jokul/menu";
import { ErrorMessage, SuccessMessage } from "@fremtind/jokul/message";
import { Select } from "@fremtind/jokul/select";
import { TextInput } from "@fremtind/jokul/text-input";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContactPickButton } from "@/contacts/ContactPickButton";
import { pickContacts } from "@/contacts/picker";
import { type Contact, parseVcards } from "@/contacts/vcard";
import { makeSvg, svgToPng } from "@/qr/make";
import {
    quizUrl,
    SITE_URL,
    vcardsPayload,
    type WifiSecurity,
    wifiPayload,
    withTracking,
} from "@/qr/payload";
import { quizzes } from "@/quizzes";
import { BackLink } from "@/ui/BackLink";
import { Page } from "@/ui/Page";
import styles from "./page.module.scss";

const download = (href: string, filename: string) => {
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    link.click();
};

const types = [
    { value: "lenke", label: "Lenke" },
    { value: "quiz", label: "Quiz" },
    { value: "wifi", label: "Wi-Fi" },
    { value: "kontakt", label: "Kontakt" },
] as const;

const securities: { value: WifiSecurity; label: string }[] = [
    { value: "WPA", label: "WPA/WPA2/WPA3" },
    { value: "WEP", label: "WEP" },
    { value: "nopass", label: "Ingen" },
];

type QrType = (typeof types)[number]["value"];

const isOneOf = <T extends string>(value: string | null, options: readonly { value: T }[]) =>
    options.find((option) => option.value === value)?.value;

const QrPage = () => {
    const [type, setType] = useState<QrType>("lenke");
    const [text, setText] = useState(SITE_URL);
    const [quiz, setQuiz] = useState(quizzes[0].slug);
    const [ssid, setSsid] = useState("");
    const [password, setPassword] = useState("");
    const [security, setSecurity] = useState<WifiSecurity>("WPA");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [organization, setOrganization] = useState("");
    const [color, setColor] = useState<string>();
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [imported, setImported] = useState<number>();

    // Forhåndsutfylling fra URL-en, så en lenke kan dele et ferdig utfylt skjema. Leses etter
    // hydrering, siden siden er statisk. Wi-Fi-passord tas aldri fra URL-en, der det havner i loggene.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const set = (key: string, apply: (value: string) => void) => {
            const value = params.get(key);
            if (value !== null) apply(value);
        };
        const fromUrl = isOneOf(params.get("type"), types);
        if (fromUrl) setType(fromUrl);
        set("tekst", setText);
        const slug = params.get("quiz");
        if (quizzes.some((entry) => entry.slug === slug)) setQuiz(slug!);
        set("ssid", setSsid);
        const fromUrlSecurity = isOneOf(params.get("sikkerhet"), securities);
        if (fromUrlSecurity) setSecurity(fromUrlSecurity);
        set("navn", setName);
        set("telefon", setPhone);
        set("epost", setEmail);
        set("organisasjon", setOrganization);
    }, []);

    const add = (found: Contact[]) => {
        setImported(found.length);
        setContacts((current) => [...current, ...found]);
    };

    const fromContacts = async () => {
        const picked = await pickContacts(true);
        // Avbrutt valg er ikke en feil, så da vises ingen melding.
        if (picked.length) add(picked);
    };

    const fromFile = async (files: { file: File }[]) => {
        const texts = await Promise.all(files.map(({ file }) => file.text()));
        add(texts.flatMap(parseVcards));
    };

    const manual = { name, phone, email, organization };
    const allContacts = name.trim() ? [...contacts, manual] : contacts;

    // SVG-en bygges som streng, så Jøkuls Logo rendres skjult og innholdet leses ut av DOM-en.
    const logoRef = useRef<HTMLDivElement>(null);
    const [logo, setLogo] = useState<string>();
    useEffect(() => {
        // Jøkuls tekstfarge følger valgt merkevare. Lyst tema tvinges, siden koden alltid har hvit bunn.
        const token = getComputedStyle(logoRef.current!).getPropertyValue(
            "--jkl-color-text-default",
        );
        setColor(token.trim() || "#000");
        const svg = logoRef.current?.querySelector("svg");
        svg?.querySelector("title")?.remove();
        setLogo(svg?.innerHTML);
    }, []);

    const value = {
        lenke: withTracking(text.trim()),
        quiz: withTracking(quizUrl(quiz), quiz),
        wifi: ssid.trim() ? wifiPayload(ssid.trim(), password, security) : "",
        kontakt: allContacts.length ? vcardsPayload(allContacts) : "",
    }[type];
    const svg = useMemo(
        () => (value && logo && color ? makeSvg(value, color, logo) : null),
        [value, color, logo],
    );

    const downloadSvg = () => {
        if (!svg) return;
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
        download(url, "qr.svg");
        URL.revokeObjectURL(url);
    };

    const downloadPng = async () => {
        if (svg) download(await svgToPng(svg), "qr.png");
    };

    const preview = svg ? (
        <>
            <div className={styles.preview} data-theme="light">
                <Image
                    className={styles.qr}
                    src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
                    alt={`QR-kode (${types.find((option) => option.value === type)?.label})`}
                />
            </div>
            <Menu
                triggerElement={
                    <Button
                        variant="primary"
                        icon={<ChevronDownIcon />}
                        iconPosition="right"
                        className={styles.download}
                    >
                        Last ned
                    </Button>
                }
                initialPlacement="bottom"
            >
                <MenuItem onClick={downloadPng}>PNG (bilde)</MenuItem>
                <MenuItem onClick={downloadSvg}>SVG (vektor, for trykk)</MenuItem>
            </Menu>
        </>
    ) : (
        <Text subdued>
            {!value
                ? "Skriv noe først."
                : type === "kontakt" && allContacts.length > 1
                  ? "For mange kontakter til én QR-kode. Fjern noen."
                  : "Teksten er for lang til en QR-kode."}
        </Text>
    );

    return (
        <Page aside={preview}>
            <div hidden ref={logoRef} data-theme="light">
                <Logo isSymbol centered />
            </div>
            <Flex direction="column" gap="m">
                <BackLink href="/">Til forsiden</BackLink>
                <Title as="h1" size="l">
                    QR-generator
                </Title>
                <Text>
                    Velg hva koden skal inneholde. Fargen følger valgt merkevare. Koden lages i
                    nettleseren din, og ingenting sendes noe sted.
                </Text>
                <Select
                    label="Type"
                    width="100%"
                    value={type}
                    items={[...types]}
                    onChange={(event) => setType(event.target.value as QrType)}
                />
                {type === "lenke" && (
                    <TextInput
                        label="Lenke eller tekst"
                        value={text}
                        autoComplete="url"
                        onChange={(event) => setText(event.target.value)}
                    />
                )}
                {type === "quiz" && (
                    <Select
                        label="Quiz"
                        width="100%"
                        value={quiz}
                        items={quizzes.map(({ slug, title }) => ({ value: slug, label: title }))}
                        onChange={(event) => setQuiz(event.target.value)}
                    />
                )}
                {type === "wifi" && (
                    <>
                        <TextInput
                            label="Nettverksnavn"
                            value={ssid}
                            name="ssid"
                            autoComplete="on"
                            onChange={(event) => setSsid(event.target.value)}
                        />
                        <Select
                            label="Sikkerhet"
                            width="100%"
                            value={security}
                            items={securities}
                            onChange={(event) => setSecurity(event.target.value as WifiSecurity)}
                        />
                        {security !== "nopass" && (
                            <TextInput
                                label="Passord"
                                value={password}
                                // oxlint-disable-next-line friksjon/autocomplete -- Wi-Fi-passordet er ikke en innlogging. Passordbehandlere ville fylt inn feil passord.
                                autoComplete="off"
                                onChange={(event) => setPassword(event.target.value)}
                            />
                        )}
                    </>
                )}
                {type === "kontakt" && (
                    <>
                        <ContactPickButton onPick={fromContacts} />
                        <FileInput
                            legend="Kontaktkort"
                            description="Last opp .vcf-filer, for eksempel delt fra Kontakter-appen. Alle kontaktene i filene kommer med. Filene leses bare i nettleseren."
                            accept=".vcf,text/vcard,text/x-vcard"
                            multiple
                            variant="small"
                            value={[]}
                            onChange={(_, files) => fromFile(files)}
                        />
                        {imported === 0 && (
                            <ErrorMessage>
                                Fant ingen kontakt i filen. Velg en .vcf-fil med navn, telefon eller
                                e-post.
                            </ErrorMessage>
                        )}
                        {!!imported && (
                            <SuccessMessage>
                                {imported === 1
                                    ? "La til 1 kontakt."
                                    : `La til ${imported} kontakter.`}
                            </SuccessMessage>
                        )}
                        {contacts.length > 0 && (
                            <Flex direction="column" gap="xs">
                                <Text id="kontakter-i-koden">Kontakter i koden</Text>
                                <List className={styles.chips} aria-labelledby="kontakter-i-koden">
                                    {contacts.map((contact, index) => (
                                        <ListItem key={index}>
                                            <Chip
                                                variant="input"
                                                aria-label={`Fjern ${contact.name || "kontakt uten navn"}`}
                                                // Navnet skal ikke havne i sporingsattributter.
                                                trackingProps={{ id: "fjern-kontakt" }}
                                                onClick={() =>
                                                    setContacts((current) =>
                                                        current.filter((_, i) => i !== index),
                                                    )
                                                }
                                            >
                                                {contact.name || contact.email || contact.phone}
                                            </Chip>
                                        </ListItem>
                                    ))}
                                </List>
                            </Flex>
                        )}
                        {contacts.length > 0 && (
                            <Title as="h2" size="xs">
                                Legg til en kontakt til
                            </Title>
                        )}
                        <TextInput
                            label="Navn"
                            value={name}
                            autoComplete="name"
                            onChange={(event) => setName(event.target.value)}
                        />
                        <TextInput
                            label="Telefon"
                            type="tel"
                            value={phone}
                            autoComplete="tel"
                            onChange={(event) => setPhone(event.target.value)}
                        />
                        <TextInput
                            label="E-post"
                            type="email"
                            value={email}
                            autoComplete="email"
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <TextInput
                            label="Organisasjon"
                            value={organization}
                            autoComplete="organization"
                            onChange={(event) => setOrganization(event.target.value)}
                        />
                    </>
                )}
            </Flex>
        </Page>
    );
};

export default QrPage;
