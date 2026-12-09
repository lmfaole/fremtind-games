---
name: lav-friksjon
description: Sjekkliste for minst mulig friksjon og universell utforming i fremtind.games. Bruk ved alt arbeid på skjemaer, flyter, nye sider og verktøy, og ved gjennomgang av UI. Brukeren skal aldri skrive, velge eller huske noe enheten, nettleseren eller appen allerede vet.
---

# Lav friksjon og inkludering

Prinsippet: **Hvert felt, hvert klikk og hvert valg koster.** Finn ut hva brukeren kan slippe før du bygger noe. Spør brukeren (ask_user, ett spørsmål om gangen) når et tiltak har avveininger, særlig personvern.

Se [docs/friksjon.md](../../../docs/friksjon.md) for begrunnelser og eksempler i repoet.

## Før du bygger

1. **Trengs feltet?** Fjern det, utled verdien eller gi det en god standardverdi.
2. **Kan det hentes i stedet for skrives?** Vurder i denne rekkefølgen:
    - Nettleserens autofyll (`autoComplete` med riktig token: `name`, `email`, `tel`, `organization`, `url`, `street-address` …).
    - Enhetens data: Contact Picker API (`navigator.contacts.select`), fil-opplasting (`.vcf`, `.ics`, `.csv`) med Jøkuls `FileInput`, utklippstavle, kamera.
    - Det brukeren allerede har gitt oss i økten (sessionStorage). Spør før noe lagres varig.
    - Forhåndsutfylling via URL-parametre, så lenker kan dele ferdig utfylte skjemaer.
3. **Progressiv forbedring:** API-er som bare finnes i noen nettlesere (Contact Picker) skal skjules når de mangler, og det må alltid finnes en vei som virker overalt.

## Mens du bygger

- Bruk Jøkul-komponenter. De har label, fokus og feilmeldinger innebygd. Ikke lag egne skjemafelt.
- `type` og `inputMode` gir riktig tastatur (`tel`, `email`, `url`, `numeric`).
- `autoComplete="off"` bare med begrunnelse i en disable-kommentar (quizsvar, Wi-Fi-passord). `pnpm lint` krever det.
- Feilmeldinger sier hva som er galt og hvordan det rettes, ved feltet (`errorLabel`). Ikke tøm feltet ved feil.
- Valider ved innsending, ikke mens brukeren skriver.
- Knapper: tydelig hovedhandling, fullbredde på mobil (`ButtonGroup`).
- Ikke flytt fokus eller innhold uventet. Ingen `autoFocus` uten grunn.
- Klart språk på bokmål. Korte setninger. Si hva som skjer med data.
- Alt skal virke med tastatur, skjermleser, 200 % zoom og `prefers-reduced-motion`.
- Bilder har `alt`, ikoner uten tekst har `aria-label`.

## Etter at du har bygget

- `pnpm lint` (jsx-a11y og `friksjon/autocomplete`) og `pnpm a11y` (pa11y mot bygde sider) skal være grønne.
- Gå gjennom flyten på mobilbredde (390 px) og tell felt og trykk. Kan noe kuttes?
- Rapporter til brukeren hva som fortsatt krever manuell innskriving, og foreslå hvordan det kan hentes.
