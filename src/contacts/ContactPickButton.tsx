// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Button } from "@fremtind/jokul/button";
import { useEffect, useState } from "react";
import { canPickContacts } from "./picker";
import styles from "./ContactPickButton.module.scss";

/**
 * «Hent fra kontakter». Vises bare der nettleseren har Contact Picker API (i praksis Chrome på
 * Android), og bare etter hydrering, siden støtten ikke kan avgjøres i den statiske HTML-en.
 */
export const ContactPickButton = ({ onPick }: { onPick: () => void }) => {
    const [supported, setSupported] = useState(false);
    useEffect(() => setSupported(canPickContacts()), []);

    if (!supported) return null;

    return (
        <Button type="button" variant="secondary" className={styles.pick} onClick={onPick}>
            Hent fra kontakter
        </Button>
    );
};
