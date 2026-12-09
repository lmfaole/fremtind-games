// Tester for lesing av kontaktkort (.vcf). Kjøres med `pnpm test`.
import assert from "node:assert/strict";
import { parseVcards } from "../src/contacts/vcard.ts";

const empty = { name: "", phone: "", email: "", organization: "" };

// Apple Kontakter: vCard 3.0 med grupperte felt, parametre og brettede linjer.
assert.deepEqual(
    parseVcards(
        [
            "BEGIN:VCARD",
            "VERSION:3.0",
            "N:Nordmann;Kari;Ola;;",
            "FN:Kari Ola Nordmann",
            "ORG:Fremtind Forsikring;Digital",
            "item1.EMAIL;type=INTERNET;type=pref:kari@exam",
            " ple.com",
            "TEL;type=CELL;type=VOICE;type=pref:+47 123 45 678",
            "TEL;type=WORK:+47 999 99 999",
            "END:VCARD",
        ].join("\r\n"),
    ),
    [
        {
            name: "Kari Ola Nordmann",
            phone: "+47 123 45 678",
            email: "kari@example.com",
            organization: "Fremtind Forsikring",
        },
    ],
);

// Uten FN brukes N. Escapede tegn leses riktig. Flere kort i samme fil.
assert.deepEqual(
    parseVcards(
        "BEGIN:VCARD\nVERSION:4.0\nN:Svensson;Sven;;;\nORG:A\\, B\nEND:VCARD\n" +
            "BEGIN:VCARD\nVERSION:4.0\nFN:Per\nTEL;VALUE=uri:tel:+4612345\nEND:VCARD\n",
    ),
    [
        { ...empty, name: "Sven Svensson", organization: "A, B" },
        { ...empty, name: "Per", phone: "+4612345" },
    ],
);

// vCard 2.1 fra eldre telefoner: quoted-printable med UTF-8.
assert.equal(
    parseVcards(
        "BEGIN:VCARD\nVERSION:2.1\nFN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:=C3=85se =C3=98deg=C3=A5rd\nEND:VCARD",
    )[0].name,
    "Åse Ødegård",
);

// Kort uten navn, telefon eller e-post, og tekst som ikke er vCard, gir ingen kontakter.
assert.deepEqual(parseVcards("BEGIN:VCARD\nORG:Bare firma\nEND:VCARD"), []);
assert.deepEqual(parseVcards("hei"), []);

console.log("Kontaktkort: OK");
