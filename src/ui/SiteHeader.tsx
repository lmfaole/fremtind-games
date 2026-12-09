// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Logo } from "@fremtind/jokul/logo";
import { SiteMenu } from "./SiteMenu";
import styles from "./SiteHeader.module.scss";

/** Felles header på alle sider, som på fremtind.no: symbollogo til forsiden og hamburgermeny. */
export const SiteHeader = () => (
    <header className={styles.header}>
        {/* oxlint-disable-next-line fremtind/jokul-elements -- Jøkul har ingen logolenke: NavLink legger til pil og Link understrek. */}
        <a href="/" aria-label="Fremtind games, til forsiden" className={styles.logo}>
            <Logo isSymbol centered={false} />
        </a>
        <SiteMenu />
    </header>
);
