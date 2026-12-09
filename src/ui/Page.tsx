import type { ReactNode } from "react";
import styles from "./Page.module.scss";

/**
 * Felles ramme for undersider uten bannerbilde. Innholdet starter på samme venstrekant som logoen
 * i headeren, som på fremtind.no. `narrow` holder linjene korte for tekst og skjema, `wide` gir
 * plass til flere kolonner.
 */
export const Page = ({
    width = "narrow",
    className,
    children,
}: {
    width?: "narrow" | "wide";
    className?: string;
    children: ReactNode;
}) => (
    <main className={styles.page}>
        <div className={[styles.column, styles[width], className].filter(Boolean).join(" ")}>
            {children}
        </div>
    </main>
);
