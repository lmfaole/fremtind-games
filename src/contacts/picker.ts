import type { Contact } from "./vcard";

// Contact Picker API finnes bare i Chrome på Android. Typene er ikke i lib.dom.
interface ContactsManager {
    select(
        properties: ("name" | "email" | "tel")[],
        options?: { multiple?: boolean },
    ): Promise<{ name?: string[]; email?: string[]; tel?: string[] }[]>;
}

const manager = (): ContactsManager | undefined =>
    typeof navigator !== "undefined" && "contacts" in navigator
        ? (navigator as Navigator & { contacts: ContactsManager }).contacts
        : undefined;

/** Kan nettleseren åpne enhetens kontaktliste? Sjekk etter hydrering, ikke ved rendering på server. */
export const canPickContacts = () => manager() !== undefined;

/**
 * Lar brukeren velge kontakter fra enheten. Bare det brukeren velger, deles med siden.
 * Gir tom liste hvis brukeren avbryter eller API-et mangler.
 */
export const pickContacts = async (multiple: boolean): Promise<Contact[]> => {
    const contacts = manager();
    if (!contacts) return [];
    try {
        const picked = await contacts.select(["name", "tel", "email"], { multiple });
        return picked.map((contact) => ({
            name: contact.name?.[0]?.trim() ?? "",
            phone: contact.tel?.[0]?.trim() ?? "",
            email: contact.email?.[0]?.trim() ?? "",
            organization: "",
        }));
    } catch {
        return [];
    }
};
