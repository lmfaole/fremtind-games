// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Button } from "@fremtind/jokul/button";
import { Flex } from "@fremtind/jokul/flex";
import { Logo } from "@fremtind/jokul/logo";
import { Select } from "@fremtind/jokul/select";
import { TextInput } from "@fremtind/jokul/text-input";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useMemo, useRef, useState } from "react";
import { colors, makeSvg, svgToPng } from "@/qr/make";
import styles from "./page.module.scss";

const download = (href: string, filename: string) => {
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    link.click();
};

const QrPage = () => {
    const [text, setText] = useState("https://fremtind.games");
    const [color, setColor] = useState<string>(colors[0].value);

    // SVG-en bygges som streng, så Jøkuls Logo rendres skjult og innholdet leses ut av DOM-en.
    const logoRef = useRef<HTMLDivElement>(null);
    const [logo, setLogo] = useState<string>();
    useEffect(() => {
        const svg = logoRef.current?.querySelector("svg");
        svg?.querySelector("title")?.remove();
        setLogo(svg?.innerHTML);
    }, []);

    const value = text.trim();
    const svg = useMemo(
        () => (value && logo ? makeSvg(value, color, logo) : null),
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
            <div hidden ref={logoRef}>
                <Logo isSymbol centered />
            </div>
            <Flex direction="column" gap="m">
                <Text size="s">
                    <a href="/" className={styles.back}>
                        ← Til forsiden
                    </a>
                </Text>
                <Title as="h1" size="l">
                    QR-generator
                </Title>
                <Text>
                    Skriv inn en lenke eller tekst. Koden lages i nettleseren din, og ingenting
                    sendes noe sted.
                </Text>
                <TextInput
                    label="Lenke eller tekst"
                    value={text}
                    autoComplete="off"
                    onChange={(event) => setText(event.target.value)}
                />
                <Select
                    label="Farge"
                    width="100%"
                    value={color}
                    items={colors.map(({ value, label }) => ({ value, label }))}
                    onChange={(event) => setColor(event.target.value)}
                />
                {svg ? (
                    <>
                        <div className={styles.preview}>
                            <img
                                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
                                alt={`QR-kode for ${value}`}
                            />
                        </div>
                        <Flex direction="column" alignItems="center" gap="8">
                            <Button variant="primary" onClick={downloadPng}>
                                Last ned PNG
                            </Button>
                            <Button variant="ghost" onClick={downloadSvg}>
                                Last ned SVG
                            </Button>
                        </Flex>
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
