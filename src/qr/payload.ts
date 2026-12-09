export const SITE_URL = "https://fremtind.games";

export const quizUrl = (slug: string) => `${SITE_URL}/quizer/${slug}/`;

/**
 * Legger UTM-parametre på nettadresser, så besøk via QR-koder kan skilles ut i analysen.
 * Tekst som ikke er en http(s)-adresse, og lenker som alt har UTM-parametre, lar vi være,
 * så sporing brukeren har satt selv ikke blandes med vår.
 */
export const withTracking = (value: string, campaign?: string) => {
    let url: URL;
    try {
        url = new URL(value);
    } catch {
        return value;
    }
    if (!/^https?:$/.test(url.protocol)) return value;
    if ([...url.searchParams.keys()].some((key) => key.startsWith("utm_"))) return value;
    url.searchParams.set("utm_source", "qr-generator");
    url.searchParams.set("utm_medium", "qr");
    if (campaign) url.searchParams.set("utm_campaign", campaign);
    return url.toString();
};

export type WifiSecurity = "WPA" | "WEP" | "nopass";

// Wi-Fi-formatet bruker backslash foran tegnene som ellers skiller felter.
const wifiEscape = (value: string) => value.replace(/[\\;,:"]/g, "\\$&");

export const wifiPayload = (ssid: string, password: string, security: WifiSecurity) =>
    `WIFI:T:${security};S:${wifiEscape(ssid)};${
        security === "nopass" ? "" : `P:${wifiEscape(password)};`
    };`;

const vcardEscape = (value: string) => value.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");

interface Contact {
    name: string;
    phone?: string;
    email?: string;
    organization?: string;
}

/** vCard 3.0. Siste ord i navnet regnes som etternavn, som `N` krever. */
export const vcardPayload = ({ name, phone, email, organization }: Contact) => {
    const parts = name.trim().split(/\s+/);
    const family = parts.length > 1 ? parts.pop()! : "";
    const given = parts.join(" ");
    return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:${vcardEscape(family)};${vcardEscape(given)};;;`,
        `FN:${vcardEscape(name.trim())}`,
        organization?.trim() && `ORG:${vcardEscape(organization.trim())}`,
        phone?.trim() && `TEL:${vcardEscape(phone.trim())}`,
        email?.trim() && `EMAIL:${vcardEscape(email.trim())}`,
        "END:VCARD",
    ]
        .filter(Boolean)
        .join("\r\n");
};

/**
 * Flere kontakter i én kode: vCard-blokkene settes etter hverandre. Ikke alle kameraapper leser
 * mer enn den første.
 */
export const vcardsPayload = (contacts: Contact[]) => contacts.map(vcardPayload).join("\r\n");
