# Minst mulig friksjon og inkludering

Brukeren skal aldri skrive, velge eller huske noe enheten, nettleseren eller appen allerede vet. Alle skal kunne bruke sidene, uansett enhet, nettleser og funksjonsevne (WCAG 2.2 AA).

## Vern

| Vern                     | Hva                                                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm lint`              | oxlint med alle `jsx-a11y`-regler og `friksjon/autocomplete` (`scripts/oxlint-friksjon.mjs`). Jøkul-komponenter er koblet til sine HTML-elementer i `.oxlintrc.json` |
| `pnpm a11y`              | pa11y-ci (axe og HTML_CodeSniffer, WCAG 2 AA) mot de bygde sidene i `out/`. Kjøres i CI og før deploy. Usikre axe-funn blir advarsler                                |
| Skill `lav-friksjon`     | Sjekkliste før, under og etter arbeid på UI (`.github/skills/lav-friksjon/SKILL.md`)                                                                                 |
| Hook `session-start.mjs` | Minner agenten på prinsippet ved hver ny sesjon                                                                                                                      |
| Hook `jokul-lint.mjs`    | Kjører oxlint, og dermed reglene over, på filene agenten endrer                                                                                                      |

### `friksjon/autocomplete`

Alle `TextInput`, `NumberInput` og `TextArea` må ha `autoComplete`. Bruk et autofyll-token (`name`, `email`, `tel`, `organization`, `url` …), eller `on` med `name` for felt der nettleseren kan foreslå tidligere verdier (lagnavn, medlemmer, Wi-Fi-navn). `off` krever en disable-kommentar med begrunnelse:

```tsx
// oxlint-disable-next-line friksjon/autocomplete -- Quizsvar: autofyll ville røpet tidligere svar.
autoComplete = "off";
```

## Tiltak i appen

- **QR-kontakt:** «Hent fra kontakter» (Contact Picker API, bare Chrome på Android) og opplasting av kontaktkort (`.vcf`, flere filer og flere kontakter per fil) legger kontaktene i koden. De vises som Jøkul `Chip` som kan fjernes, og skjemafeltene kan legge til én kontakt til. Alle havner i samme QR-kode (`vcardsPayload`). Feltene har autofyll for brukerens egne opplysninger. Lesingen ligger i `src/contacts/` (`parseVcards`, `pickContacts`) og testes i `scripts/test-vcard.ts`.
- **QR via URL:** `/qr/?type=…` fyller ut skjemaet, så en lenke kan dele en ferdig QR-kode. Parametre: `type` (`lenke`, `quiz`, `wifi`, `kontakt`), `tekst`, `quiz` (slug), `ssid`, `sikkerhet` (`WPA`, `WEP`, `nopass`), `navn`, `telefon`, `epost` og `organisasjon`. Eksempel: `/qr/?type=quiz&quiz=norge-sverige-2`. Wi-Fi-passord tas aldri fra URL-en.
- **Lag og medlemmer:** fylles ut fra forrige quiz i samme fane (`fremtind-games:forrige:*` i sessionStorage). Feltene har `autoComplete="on"` med `name`, så nettleseren også foreslår navn brukt før. Medlemmer kan hentes fra kontakter der det støttes. Ingenting lagres varig, så navnene blir ikke liggende på delte maskiner.

## Personvern

Data fra kontakter og filer leses bare i nettleseren og sendes ingen steder. Lagres noe nytt på enheten, skal brukeren spørres og personvernsiden oppdateres.
