// Tester for QR-innholdet (Wi-Fi og kontaktkort). Kjøres med `pnpm test`.
import assert from "node:assert/strict";
import {
    quizUrl,
    vcardPayload,
    vcardsPayload,
    wifiPayload,
    withTracking,
} from "../src/qr/payload.ts";

assert.equal(quizUrl("norge-sverige-1"), "https://fremtind.games/quizer/norge-sverige-1/");

assert.equal(
    withTracking(quizUrl("norge-sverige-1"), "norge-sverige-1"),
    "https://fremtind.games/quizer/norge-sverige-1/?utm_source=qr-generator&utm_medium=qr&utm_campaign=norge-sverige-1",
);
assert.equal(
    withTracking("https://example.com/side?a=1#topp"),
    "https://example.com/side?a=1&utm_source=qr-generator&utm_medium=qr#topp",
);
// Brukerens egen sporing og ren tekst skal ikke røres.
assert.equal(
    withTracking("https://example.com/?utm_source=x"),
    "https://example.com/?utm_source=x",
);
assert.equal(withTracking("Hei på deg"), "Hei på deg");
assert.equal(withTracking("mailto:a@example.com"), "mailto:a@example.com");

assert.equal(wifiPayload("Kontor", "hemmelig", "WPA"), "WIFI:T:WPA;S:Kontor;P:hemmelig;;");
assert.equal(wifiPayload("Gjest", "", "nopass"), "WIFI:T:nopass;S:Gjest;;");
// Tegn som skiller felter må escapes, ellers leses passordet feil.
assert.equal(wifiPayload("a;b", 'p:a"s,s\\', "WPA"), 'WIFI:T:WPA;S:a\\;b;P:p\\:a\\"s\\,s\\\\;;');

assert.equal(
    vcardPayload({ name: "Kari Ola Nordmann", phone: "+47 123 45 678", email: "kari@example.com" }),
    [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Nordmann;Kari Ola;;;",
        "FN:Kari Ola Nordmann",
        "TEL:+47 123 45 678",
        "EMAIL:kari@example.com",
        "END:VCARD",
    ].join("\r\n"),
);
assert.match(vcardPayload({ name: "Fremtind", organization: "A, B; C" }), /ORG:A\\, B\\; C/);

assert.equal(
    vcardsPayload([{ name: "Kari" }, { name: "Ola" }]),
    `${vcardPayload({ name: "Kari" })}\r\n${vcardPayload({ name: "Ola" })}`,
);

console.log("QR-innhold: OK");
