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
            {/* oxlint-disable-next-line fremtind/jokul-elements -- Jøkul har ingen logolenke: NavLink legger til pil og Link understrek. */}
            <a href="/" aria-label="Fremtind games, til forsiden" className={styles.logo}>
                <Logo isSymbol centered={false} />
            </a>
            <SiteMenu />
        </header>
        <Image src={image} alt={imageAlt} className={styles.image} />
        <Flex direction="column" gap="m" className={styles.text}>
            {back && (
                <NavLink as="a" href={back.href} back className={styles.back}>
                    {back.label}
                </NavLink>
            )}
            <Title as="h1" size="xl">
                {title}
            </Title>
            {children}
        </Flex>
    </section>
);
