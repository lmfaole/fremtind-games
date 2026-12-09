---
name: interaktiv
description: Regler for å ta brukeren med på beslutninger i design og implementering i fremtind.games. Bruk ved all planlegging, alt UI- og designarbeid, og før hver commit med synlige endringer.
---

# Interaktive beslutninger

Prinsippet: **Brukeren eier valgene, agenten gjør arbeidet.** Spør så ofte det er nyttig, men aldri om noe du kan finne ut selv eller som har ett åpenbart svar.

## Når du skal spørre

Spør (med `ask_user`) før du bestemmer:

- **Design:** layout, hierarki, plassering, hvilken Jøkul-komponent eller variant, tekst og tone i UI, bilder og utsnitt.
- **Oppførsel:** hva som skjer ved feil, tomme tilstander, hva som lagres og hvor lenge, hva som deles via URL.
- **Omfang:** hvilke funn eller forbedringer som skal gjøres, rekkefølge, hva som utsettes.
- **Avveininger:** personvern, ytelse mot enkelhet, avvik fra Jøkul, nye avhengigheter, endringer som bryter URL-er eller lagret data.
- **Når du er usikker** på hva brukeren mener. Ikke gjett.

Ikke spør om:

- Ting du kan slå opp i koden, Jøkul eller dokumentasjonen.
- Ting reglene i AGENTS.md allerede bestemmer (tokens, lint, commit-stil, språk).
- Rene implementasjonsdetaljer uten synlig effekt, som variabelnavn eller filstruktur innenfor en etablert konvensjon.

## Slik spør du

- Ett spørsmål om gangen, med svaralternativer. Sett anbefalingen først og merk den «(Anbefalt)».
- Gi kort grunnlag før spørsmålet: hva du fant, og hva alternativene betyr for brukeren av appen.
- Ved mange funn: list dem nummerert, og spør først om omfang (alle, et utvalg, hvilken rekkefølge). Spør deretter om valg innenfor hvert punkt når det finnes reelle alternativer.
- Fortsett med arbeid som ikke avhenger av svaret, men ikke bygg videre på en antakelse.

## Godkjenning før commit

- Før hver commit med **synlige endringer** (UI, layout, tekst, bilder): ta skjermbilder på mobil (390 px) og desktop (1440 px) av de berørte sidene, vis dem til brukeren, og be om godkjenning med `ask_user`.
- Endringer uten synlig effekt (refaktorering, tester, lint, dokumentasjon) committes uten egen godkjenning, men nevnes i oppsummeringen.
- Push og deploy bare når brukeren ber om det.

## Ferdigstilling

- Oppsummer hva som ble bestemt og av hvem, og hva som gjenstår.
- Nevn antakelser du måtte gjøre, så brukeren kan korrigere dem.
