// Jøkul 6.3 har ingen "use client"-direktiver (se docs/jokul.md).
"use client";
import { Button } from "@fremtind/jokul/button";
import { Flex } from "@fremtind/jokul/flex";
import styles from "./ButtonGroup.module.scss";

interface Action {
    type: "submit" | "button";
    children: string;
    onClick?: () => void;
}

/**
 * Erstatter Jøkuls `ButtonGroup`, som ble fjernet i 6.x. Knappene har full bredde på mobil og naturlig bredde fra medium skjerm, med hovedhandling over eventuell sekundærhandling.
 */
export const ButtonGroup = ({
    mainAction,
    secondaryAction,
    bottom = false,
    className,
}: {
    mainAction: Action;
    secondaryAction?: Action;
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
        <Button {...mainAction} variant="primary" />
        {secondaryAction && <Button {...secondaryAction} variant="ghost" />}
    </Flex>
);
