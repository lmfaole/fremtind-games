// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { Image } from "@fremtind/jokul/image";
import { Logo } from "@fremtind/jokul/logo";
import { NavLink } from "@fremtind/jokul/nav-link";
import { Title } from "@fremtind/jokul/typography";
import type { ReactNode } from "react";
import { SiteMenu } from "./SiteMenu";
import styles from "./Hero.module.scss";

/**
 * Header med logo (og eventuell tilbake-lenke), banner med bilde kant til kant og tittel og tekst
 * under. Bruker temaet til forelderen.
 */
export const Hero = ({
    title,
    image,
    imageAlt = "",
    back,
    children,
}: {
    title: string;
    image: string;
    imageAlt?: string;
    back?: { href: string; label: string };
    children?: ReactNode;
}) => (
    <section className={styles.hero}>
        <header className={styles.header}>
            <a href="/" aria-label="Fremtind games, til forsiden" className={styles.logo}>
                <Logo isSymbol centered={false} />
            </a>
            <div className={styles.actions}>
                {back && (
                    <NavLink as="a" href={back.href} back>
                        {back.label}
                    </NavLink>
                )}
                <SiteMenu />
            </div>
        </header>
        <Image src={image} alt={imageAlt} className={styles.image} />
        <Flex direction="column" gap="m" className={styles.text}>
            <Title as="h1" size="xl">
                {title}
            </Title>
            {children}
        </Flex>
    </section>
);
