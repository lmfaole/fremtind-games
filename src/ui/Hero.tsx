// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { Image } from "@fremtind/jokul/image";
import { NavLink } from "@fremtind/jokul/nav-link";
import { Title } from "@fremtind/jokul/typography";
import type { CSSProperties, ReactNode } from "react";
import styles from "./Hero.module.scss";

/**
 * Banner med bilde kant til kant, og tittel og tekst under. Headeren ligger i rotlayouten.
 * `imagePosition` er en CSS `object-position` som holder motivet synlig i det brede utsnittet.
 */
export const Hero = ({
    title,
    image,
    imageAlt = "",
    imagePosition = "center",
    back,
    children,
}: {
    title: string;
    image: string;
    imageAlt?: string;
    imagePosition?: string;
    back?: { href: string; label: string };
    children?: ReactNode;
}) => (
    <section className={styles.hero}>
        {/* Jøkuls Image tar ikke style, så utsnittet settes som CSS-variabel på en omsluttende div. */}
        <div style={{ "--hero-image-position": imagePosition } as CSSProperties}>
            <Image src={image} alt={imageAlt} className={styles.image} />
        </div>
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
