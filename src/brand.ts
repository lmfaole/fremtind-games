import { BRANDS, type Brand } from "@fremtind/jokul/utilities";

// Jøkul har ingen visningsnavn. Merkevarer Jøkul legger til senere vises med verdien som navn.
const labels: Partial<Record<Brand, string>> = {
    fremtind: "Fremtind",
    sparebank1: "SpareBank 1",
    dnb: "DNB",
    eika: "Eika",
};

const label = (brand: Brand) => labels[brand] ?? brand.charAt(0).toUpperCase() + brand.slice(1);

/**
 * Alle merkevarer i Jøkul, med Fremtind først. Fremtind er standard og har tom verdi, så den ikke
 * setter `data-brand` og eldre lagrede valg (tom streng) fortsatt gjelder.
 */
export const brands = [
    { value: "", label: label("fremtind") },
    ...BRANDS.filter((brand) => brand !== "fremtind").map((brand) => ({
        value: brand,
        label: label(brand),
    })),
];

export const BRAND_KEY = "fremtind-games:brand";

// Kjøres i <head> før første tegning, slik at valgt tema ikke blinker.
export const applyStoredBrandScript = `try{var b=localStorage.getItem(${JSON.stringify(BRAND_KEY)});if(b)document.documentElement.setAttribute("data-brand",b)}catch(e){}`;

export const readBrand = (): string => {
    try {
        const stored = window.localStorage.getItem(BRAND_KEY) ?? "";
        return brands.some((brand) => brand.value === stored) ? stored : "";
    } catch {
        return "";
    }
};

export const setBrand = (value: string) => {
    if (value) {
        document.documentElement.setAttribute("data-brand", value);
    } else {
        document.documentElement.removeAttribute("data-brand");
    }
    try {
        if (value) {
            window.localStorage.setItem(BRAND_KEY, value);
        } else {
            window.localStorage.removeItem(BRAND_KEY);
        }
    } catch {
        // Lagring kan være blokkert. Valget gjelder da bare til siden lastes på nytt.
    }
};
