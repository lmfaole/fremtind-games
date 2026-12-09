import { create } from "qrcode";

export const colors = [
    { value: "#0E0D0C", label: "Svart" },
    { value: "#00383D", label: "Petrol" },
    { value: "#003782", label: "Blå" },
] as const;

// Logosymbolet dekker ca. 6 % av arealet (med kantmarg), godt innenfor det høy feilkorreksjon (H) tåler.
const LOGO_SHARE = 0.2;
const QUIET_ZONE = 4;

// Utsnittet av Jøkuls `Logo isSymbol centered` (viewBox 32 27 581 120) som rammer inn symbolet.
const LOGO_VIEWBOX = "35 22 160 160";

/**
 * Bygger QR-koden som SVG. `logo` er innholdet i Jøkuls `Logo` (uten ytterste `<svg>`). Returnerer null hvis teksten er for lang.
 */
export const makeSvg = (text: string, color: string, logo: string): string | null => {
    let qr;
    try {
        qr = create(text, { errorCorrectionLevel: "H" });
    } catch {
        return null;
    }
    const { size, data } = qr.modules;
    const total = size + QUIET_ZONE * 2;
    let path = "";
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (data[y * size + x]) path += `M${x + QUIET_ZONE} ${y + QUIET_ZONE}h1v1h-1z`;
        }
    }
    const side = size * LOGO_SHARE;
    const pad = side * 0.2;
    const offset = (total - side) / 2;
    const body =
        `<rect width="${total}" height="${total}" fill="#fff"/><path d="${path}" fill="${color}" shape-rendering="crispEdges"/>` +
        `<rect x="${offset - pad}" y="${offset - pad}" width="${side + pad * 2}" height="${side + pad * 2}" rx="${pad}" fill="#fff"/>` +
        `<svg x="${offset}" y="${offset}" width="${side}" height="${side}" viewBox="${LOGO_VIEWBOX}" fill="currentColor" stroke="currentColor" color="${color}">${logo}</svg>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}">${body}</svg>`;
};

export const svgToPng = (svg: string, width = 1024): Promise<string> =>
    new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = width;
            const context = canvas.getContext("2d");
            if (!context) return reject(new Error("Canvas mangler"));
            context.imageSmoothingEnabled = false;
            context.drawImage(image, 0, 0, width, width);
            resolve(canvas.toDataURL("image/png"));
        };
        image.onerror = () => reject(new Error("Kunne ikke tegne SVG"));
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    });
