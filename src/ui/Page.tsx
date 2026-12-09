import type { ReactNode } from "react";
import styles from "./Page.module.scss";

/**
 * Felles ramme for undersider uten bannerbilde, med samme bredde som headeren. `aside` legger
 * innhold i en egen kolonne til høyre fra medium skjerm (under hovedinnholdet på mobil).
 */
export const Page = ({
    aside,
    className,
    children,
}: {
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
            <div className={[styles.column, className].filter(Boolean).join(" ")}>{children}</div>
        )}
    </main>
);
