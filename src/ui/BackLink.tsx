// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { NavLink } from "@fremtind/jokul/nav-link";
import type { ReactNode } from "react";
import styles from "./BackLink.module.scss";

/** Tilbakelenke øverst på en side. Står på egen linje med naturlig bredde, også i flex-kolonner. */
export const BackLink = ({ href, children }: { href: string; children: ReactNode }) => (
    <NavLink as="a" href={href} back className={styles.back}>
        {children}
    </NavLink>
);
