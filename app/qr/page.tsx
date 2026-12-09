// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Button } from "@fremtind/jokul/button";
import { Flex } from "@fremtind/jokul/flex";
import { TextInput } from "@fremtind/jokul/text-input";
import { Text, Title } from "@fremtind/jokul/typography";
import { useEffect, useState } from "react";
import { toDataURL, toString as toSvg } from "qrcode";
import styles from "./page.module.scss";

// Høy feilkorreksjon gjør at koden fortsatt leses om den er skitten eller delvis dekket.
const options = { errorCorrectionLevel: "H", margin: 0 } as const;

const download = (href: string, filename: string) => {
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    link.click();
};

const QrPage = () => {
    const [text, setText] = useState("https://fremtind.games");
    const [png, setPng] = useState<string>();

    useEffect(() => {
        const value = text.trim();
        if (!value) {
            setPng(undefined);
            return;
        }
        let cancelled = false;
        toDataURL(value, { ...options, width: 1024 }).then(
            (url) => !cancelled && setPng(url),
            () => !cancelled && setPng(undefined),
        );
        return () => {
            cancelled = true;
        };
    }, [text]);

    const downloadSvg = async () => {
        const svg = await toSvg(text.trim(), { ...options, type: "svg" });
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
        download(url, "qr.svg");
        URL.revokeObjectURL(url);
    };

    return (
        <main className={styles.page}>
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
                {png ? (
                    <>
                        <div className={styles.preview}>
                            <img src={png} alt={`QR-kode for ${text.trim()}`} />
                        </div>
                        <Flex direction="column" alignItems="center" gap="8">
                            <Button variant="primary" onClick={() => download(png, "qr.png")}>
                                Last ned PNG
                            </Button>
                            <Button variant="ghost" onClick={downloadSvg}>
                                Last ned SVG
                            </Button>
                        </Flex>
                    </>
                ) : (
                    <Text subdued>
                        {text.trim() ? "Teksten er for lang til en QR-kode." : "Skriv noe først."}
                    </Text>
                )}
            </Flex>
        </main>
    );
};

export default QrPage;
