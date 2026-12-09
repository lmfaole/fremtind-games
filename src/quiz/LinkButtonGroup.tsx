// Jøkul 6.3 har ingen "use client"-direktiver (se docs/jokul.md).
"use client";
import { Button } from "@fremtind/jokul/button";
import { Flex } from "@fremtind/jokul/flex";
import styles from "./ButtonGroup.module.scss";

interface LinkAction {
    href: string;
    label: string;
}

/**
 * Som Jøkuls `ButtonGroup`, men med lenker (`Button as="a"`). `ButtonGroup` er typet bare for
 * `button`, og navigasjon skal være ekte lenker, ikke `onClick` med `router.push`.
 */
export const LinkButtonGroup = ({
    main,
    bottom = false,
    className,
}: {
    main: LinkAction;
    /** Nederst på siden på mobil, rett under innholdet fra medium skjerm. */
    bottom?: boolean;
    className?: string;
}) => (
    <Flex
        className={[styles.group, bottom && styles.bottom, className].filter(Boolean).join(" ")}
        direction="column"
        alignItems="stretch"
        gap="8"
    >
        <Button as="a" href={main.href} variant="primary">
            {main.label}
        </Button>
    </Flex>
);
