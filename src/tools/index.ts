export interface Tool {
    slug: string;
    title: string;
    description: string;
    href: string;
}

/** Alle verktøyene, i den rekkefølgen de vises på forsiden. Legg nye verktøy til her. */
export const tools: readonly Tool[] = [
    {
        slug: "qr",
        title: "QR-generator",
        description: "Lag en QR-kode med Fremtind-logo av en lenke eller tekst.",
        href: "/qr/",
    },
];
