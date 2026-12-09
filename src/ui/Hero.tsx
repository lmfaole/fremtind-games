// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { Image } from "@fremtind/jokul/image";
import { Title } from "@fremtind/jokul/typography";
import type { ReactNode } from "react";
import styles from "./Hero.module.scss";

/**
 * Banner med bilde kant til kant øverst, og tittel og tekst under. Bruker temaet til forelderen.
 */
export const Hero = ({
    title,
    image,
    imageAlt = "",
    children,
}: {
    title: string;
    image: string;
    imageAlt?: string;
    children?: ReactNode;
}) => (
    <section className={styles.hero}>
        <Image src={image} alt={imageAlt} className={styles.image} />
        <Flex direction="column" gap="m" className={styles.text}>
            <Title as="h1" size="xl">
                {title}
            </Title>
            {children}
        </Flex>
    </section>
);
