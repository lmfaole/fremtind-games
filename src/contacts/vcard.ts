/** Kontaktopplysninger hentet fra enheten. Tomme felt er tomme strenger. */
export interface Contact {
    name: string;
    phone: string;
    email: string;
    organization: string;
}

// Linjer kan brettes: en linje som starter med mellomrom eller tab hører til forrige.
const unfold = (text: string) => text.replace(/\r\n|\r/g, "\n").replace(/\n[ \t]/g, "");

const unescape = (value: string) =>
    value.replace(/\\([\\;,nN])/g, (_, char: string) => (char.toLowerCase() === "n" ? "\n" : char));

// vCard 2.1 fra eldre telefoner koder ofte æøå som quoted-printable.
const decodeQuotedPrintable = (value: string) => {
    const bytes: number[] = [];
    const text = value.replace(/=\n/g, "");
    for (let i = 0; i < text.length; i++) {
        if (text[i] === "=" && /^[0-9A-F]{2}$/i.test(text.slice(i + 1, i + 3))) {
            bytes.push(parseInt(text.slice(i + 1, i + 3), 16));
            i += 2;
        } else {
            bytes.push(...new TextEncoder().encode(text[i]));
        }
    }
    return new TextDecoder().decode(new Uint8Array(bytes));
};

// Deler på separator som ikke er escapet med backslash.
const splitUnescaped = (value: string, separator: string) =>
    value.split(new RegExp(`(?<!\\\\)${separator}`));

/** Leser alle kontakter i en vCard-fil (2.1, 3.0 og 4.0). Ukjente felt ignoreres. */
export const parseVcards = (text: string): Contact[] => {
    const contacts: Contact[] = [];
    let current: (Contact & { structured: string }) | null = null;

    for (const line of unfold(text).split("\n")) {
        const colon = line.indexOf(":");
        if (colon < 0) continue;
        const [rawName, ...params] = line.slice(0, colon).split(";");
        // Grupperte felt som `item1.EMAIL` er vanlige fra Apple Kontakter.
        const property = rawName.replace(/^.*\./, "").toUpperCase();
        let value = line.slice(colon + 1);
        if (params.some((param) => /^(ENCODING=)?QUOTED-PRINTABLE$/i.test(param))) {
            value = decodeQuotedPrintable(value);
        }

        if (property === "BEGIN" && value.toUpperCase() === "VCARD") {
            current = { name: "", phone: "", email: "", organization: "", structured: "" };
        } else if (property === "END" && current) {
            const { structured, ...contact } = current;
            contacts.push({ ...contact, name: contact.name || structured });
            current = null;
        } else if (current) {
            if (property === "FN") current.name ||= unescape(value).trim();
            if (property === "N") {
                // N er Etternavn;Fornavn;Mellomnavn;Prefiks;Suffiks.
                const [family = "", given = "", middle = ""] = splitUnescaped(value, ";").map(
                    unescape,
                );
                current.structured ||= [given, middle, family].filter(Boolean).join(" ").trim();
            }
            if (property === "TEL") current.phone ||= unescape(value.replace(/^tel:/i, "")).trim();
            if (property === "EMAIL") current.email ||= unescape(value).trim();
            if (property === "ORG")
                current.organization ||= unescape(splitUnescaped(value, ";")[0]).trim();
        }
    }

    return contacts.filter((contact) => contact.name || contact.phone || contact.email);
};
