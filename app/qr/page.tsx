// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { Image } from "@fremtind/jokul/image";
import { Logo } from "@fremtind/jokul/logo";
import { NavLink } from "@fremtind/jokul/nav-link";
import { Select } from "@fremtind/jokul/select";
import { TextInput } from "@fremtind/jokul/text-input";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useMemo, useRef, useState } from "react";
import { makeSvg, svgToPng } from "@/qr/make";
import { quizUrl, SITE_URL, vcardPayload, type WifiSecurity, wifiPayload } from "@/qr/payload";
import { ButtonGroup } from "@/quiz/ButtonGroup";
import { quizzes } from "@/quizzes";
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

const QrPage = () => {
    const [type, setType] = useState<(typeof types)[number]["value"]>("lenke");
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
        lenke: text.trim(),
        quiz: quizUrl(quiz),
        wifi: ssid.trim() ? wifiPayload(ssid.trim(), password, security) : "",
        kontakt: name.trim() ? vcardPayload({ name, phone, email, organization }) : "",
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

    return (
        <main className={styles.page}>
            <div hidden ref={logoRef} data-theme="light">
                <Logo isSymbol centered />
            </div>
            <Flex direction="column" gap="m">
                <NavLink as="a" href="/" back className={styles.back}>
                    Til forsiden
                </NavLink>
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
                    onChange={(event) =>
                        setType(event.target.value as (typeof types)[number]["value"])
                    }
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
                {svg ? (
                    <>
                        <div className={styles.preview} data-theme="light">
                            <Image
                                className={styles.qr}
                                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
                                alt={`QR-kode (${types.find((option) => option.value === type)?.label})`}
                            />
                        </div>
                        <ButtonGroup
                            mainAction={{
                                type: "button",
                                children: "Last ned PNG",
                                onClick: downloadPng,
                            }}
                            secondaryAction={{
                                type: "button",
                                children: "Last ned SVG",
                                onClick: downloadSvg,
                            }}
                        />
                    </>
                ) : (
                    <Text subdued>
                        {value ? "Teksten er for lang til en QR-kode." : "Skriv noe først."}
                    </Text>
                )}
            </Flex>
        </main>
    );
};

export default QrPage;
