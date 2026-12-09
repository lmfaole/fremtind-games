// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { Link } from "@fremtind/jokul/link";
import { Select } from "@fremtind/jokul/select";
import { Text } from "@fremtind/jokul/typography";
import { useEffect, useState } from "react";
import { brands, readBrand, setBrand } from "@/brand";
import styles from "./SiteFooter.module.scss";

/** Felles bunntekst på alle sider: valg av merkevare og personvern. */
export const SiteFooter = () => {
    const [brand, setBrandState] = useState("");

    // Valget ligger i localStorage, som bare finnes i nettleseren.
    useEffect(() => setBrandState(readBrand()), []);

    return (
        <footer className={styles.footer}>
            <Flex direction="column" gap="s" className={styles.content}>
                <Select
                    label="Velg merkevare"
                    width="100%"
                    value={brand}
                    items={brands.map(({ value, label }) => ({ value, label }))}
                    onChange={(event) => {
                        setBrandState(event.target.value);
                        setBrand(event.target.value);
                    }}
                />
                <Text size="s" subdued>
                    <Link href="/personvern/">Personvern</Link>
                </Text>
            </Flex>
        </footer>
    );
};
