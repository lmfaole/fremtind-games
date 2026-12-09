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
        description: "Lag QR-koder for lenker, quizer, Wi-Fi og kontakter.",
        href: "/qr/",
    },
];
