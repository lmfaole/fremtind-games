import type { ReactNode } from "react";
import styles from "./Page.module.scss";

/**
 * Felles ramme for undersider uten bannerbilde, innenfor samme bredde som headeren. `narrow`
 * midtstilles og holder linjene korte for tekst og skjema, `wide` gir plass til flere kolonner. `aside` legger innhold i en egen kolonne til høyre fra medium skjerm
 * (under hovedinnholdet på mobil), og gjør siden `wide`.
 */
export const Page = ({
    width = "narrow",
    aside,
    className,
    children,
}: {
    width?: "narrow" | "wide";
    aside?: ReactNode;
    className?: string;
    children: ReactNode;
}) => (
    <main className={styles.page}>
        {aside ? (
            <div className={[styles.columns, className].filter(Boolean).join(" ")}>
                <div className={styles.column}>{children}</div>
                <aside className={[styles.column, styles.aside].join(" ")}>{aside}</aside>
            </div>
        ) : (
            <div className={[styles.column, styles[width], className].filter(Boolean).join(" ")}>
                {children}
            </div>
        )}
    </main>
);
