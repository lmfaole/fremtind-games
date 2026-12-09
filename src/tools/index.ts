export interface Tool {
    slug: string;
    title: string;
    href: string;
    /** Kort forklaring på verktøyets kort på forsiden. */
    description: string;
    /** Bilde på kortet, vises i 16:9. */
    image: string;
    imageAlt: string;
}

/** Alle verktøyene, i den rekkefølgen de vises på forsiden. Legg nye verktøy til her. */
export const tools: readonly Tool[] = [
    {
        slug: "qr",
        title: "QR-generator",
        href: "/qr/",
        description: "Lag QR-koder med Fremtind-logoen for lenker, quizer, wifi og kontakter.",
        // Laget med QR-generatoren selv (lenke til fremtind.games, lyst tema), lagt midt på 16:9.
        image: "/qr-generator.svg",
        imageAlt: "QR-kode til fremtind.games med Fremtind-symbolet i midten",
    },
];
