# AGENTS.md

Instruksjoner for KI-agenter og andre som jobber i repoet. Mer detaljer: [CONTRIBUTING.md](CONTRIBUTING.md) og [docs/](docs/).

## Hva er dette

fremtind.games: statiske quizer (Next.js 16, `output: "export"`, React 19, Jøkul, SCSS) om Norge og Sveriges popkultur og historie. Hver quiz har egne URL-er under `/quizer/<slug>/`, med ett spørsmål per side. Svar lagres i nettleseren, og hver quiz kan bare tas én gang per nettleser. En quiz kan ha en åpningstid. Språk i UI og kode-kommentarer er norsk. Pakkebehandler: pnpm, Node 22.

## Kommandoer

| Kommando                          | Bruk                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------- |
| `corepack enable && pnpm install` | Installer                                                                        |
| `pnpm dev`                        | Utviklingsserver (localhost:3000)                                                |
| `pnpm verify`                     | Typesjekk + `format:check` + `lint` + `check` + `test`. **Kjør før hver commit** |
| `pnpm format`                     | Formater med Prettier                                                            |
| `pnpm lint`                       | Bare Jøkul-tokens i SCSS og Jøkul-komponenter i TSX, jsx-a11y og autofyll        |
| `pnpm a11y`                       | pa11y (WCAG 2 AA) mot `out/`. Krever `pnpm build`. Kjøres i CI og før deploy     |
| `pnpm check`                      | Valider alle quizer i `src/quizzes/`                                             |
| `pnpm test`                       | Test `quizStatus` og poengberegning. Inngår i `pnpm verify`                      |
| `pnpm build`                      | Statisk eksport til `out/` (CI kjører også denne)                                |

## Filkart

| Sti                                                                       | Innhold                                                                                                                           |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `src/quizzes/<slug>.ts`                                                   | Én quiz: metadata, seksjoner, spørsmål, valgfri `opens`/`closes`                                                                  |
| `src/quizzes/index.ts`                                                    | `quizzes` (rekkefølgen på forsiden) og `getQuiz(slug)`. Registrer her                                                             |
| `src/tools/index.ts`                                                      | `tools` (verktøy på forsiden, under «Verktøy»). Registrer nye verktøy her                                                         |
| `src/quiz/types.ts`                                                       | `Quiz`, `Question`-typene og `defineQuiz`                                                                                         |
| `src/quiz/answers.ts`                                                     | `isCorrect`, `isAnswered`, `answerKeys`, `sectionOf`                                                                              |
| `src/quiz/status.ts`                                                      | `quizStatus` (åpningstid) og datoformatering                                                                                      |
| `src/quiz/duration.ts`                                                    | `estimatedMinutes`: omtrentlig tid for en quiz                                                                                    |
| `src/quiz/QuizGate.tsx`                                                   | Sperrer lag, medlemmer og spørsmål utenfor åpningstiden                                                                           |
| `src/quiz/QuestionPage.tsx`                                               | UI for ett spørsmål (klientkomponent)                                                                                             |
| `src/quiz/storage.ts`                                                     | Lagring per quiz-slug (svar, lagnavn, medlemmer, fullført)                                                                        |
| `src/quiz/score.ts`                                                       | `readScore`: poeng for en fullført quiz, brukt av forsiden                                                                        |
| `src/analytics/`                                                          | Valgfri statistikk: `sendAnswer`, `fetchStats`, `QuestionStats`                                                                   |
| `src/contacts/`                                                           | `parseVcards` (.vcf) og `pickContacts` (Contact Picker API), brukt av QR og medlemmer                                             |
| `src/ui/SiteHeader.tsx`                                                   | Felles header i rotlayouten: symbollogo til forsiden og `SiteMenu`. Ligger på alle sider                                          |
| `src/ui/Hero.tsx`                                                         | Bannerbilde (utsnitt via `imagePosition`), valgfri tilbake-`NavLink`, tittel og tekst. Forsiden og quizens forside                |
| `src/ui/SiteMenu.tsx`                                                     | Hamburgermeny (Jøkul `Menu`) med forside, quizer og verktøy fra registrene                                                        |
| `src/ui/SiteFooter.tsx`                                                   | Felles bunntekst i rotlayouten: «Velg merkevare» og personvern                                                                    |
| `src/ui/Page.tsx`                                                         | Ramme for undersider uten banner: `narrow` (midtstilt), `wide` eller to kolonner med `aside`                                      |
| `src/ui/BackLink.tsx`                                                     | Tilbakelenke (`NavLink back`) øverst på sider                                                                                     |
| `src/contacts/ContactPickButton.tsx`                                      | «Hent fra kontakter», vises bare der Contact Picker finnes                                                                        |
| `src/brand.ts`                                                            | Merkevarer fra Jøkuls `BRANDS` og valget i `localStorage`                                                                         |
| `app/page.tsx`                                                            | Forside: `Hero` (bannerbilde), «Quizer» som `Card` og «Verktøy» som `Card` i samme rutenett                                       |
| `app/qr/page.tsx`                                                         | QR-generator: lenke, quiz, Wi-Fi eller kontakt til PNG/SVG med Jøkul-logo i midten og tekstfargen fra temaet, lages i nettleseren |
| `app/quizer/[slug]/`                                                      | Layout med `generateStaticParams`, quizens forside, `lag`, `medlemmer`, `resultat`                                                |
| `app/quizer/[slug]/(steg)/[step]/`                                        | Server Component, genererer (slug, steg), videresender til `QuestionPage`                                                         |
| `app/quiz/…`                                                              | Gamle URL-er: tynne sider som omdirigerer til `/quizer/norge-sverige-1/…`                                                         |
| `app/globals.scss`                                                        | Globale stiler og overstyringer av Jøkul                                                                                          |
| `scripts/stylelint-jokul-tokens.mjs`, `scripts/oxlint-jokul-elements.mjs` | Lintreglene bak `pnpm lint` (se `docs/jokul.md`)                                                                                  |
| `scripts/oxlint-friksjon.mjs`, `scripts/a11y.mjs`                         | `friksjon/autocomplete` og `pnpm a11y` (se `docs/friksjon.md`)                                                                    |
| `scripts/check-questions.ts`                                              | Validering bak `pnpm check`                                                                                                       |
| `scripts/copy-fonts.mjs`                                                  | Kopierer Jøkul-fonter til `public/fonts` (kjøres av `predev`/`prebuild`)                                                          |
| `.github/workflows/`                                                      | `ci.yml` (verify + build) og `deploy.yml` (GitHub Pages fra `main`)                                                               |
| `.github/hooks/`                                                          | Copilot CLI-hooks: minner om reglene ved start og krever Jøkul-undersøkelse før UI-endringer                                      |
| `docs/`                                                                   | Arkitektur, Jøkul-fallgruver, deploy, friksjon og UU                                                                              |

Import-alias: `@/*` peker til `src/*`.

## Konvensjoner

- Norsk (bokmål) i UI-tekster, kommentarer, dokumentasjon og commit-meldinger.
- 4 mellomrom, Prettier (`.prettierrc`, `.editorconfig`). Kjør `pnpm format`.
- Kommentarer forklarer hvorfor, ikke hva.
- Nye spørsmål og seksjoner: følg [CONTRIBUTING.md](CONTRIBUTING.md#legge-til-et-spørsmål).

## Gotchas

Detaljer og begrunnelser: [docs/jokul.md](docs/jokul.md) og [docs/arkitektur.md](docs/arkitektur.md).

- Jøkul `6.3.0` har ingen `"use client"`. Sider som bruker Jøkul-komponenter må selv ha `"use client"`, ellers feiler bygget med `useRef is not a function`. Unntak: `app/quizer/[slug]/(steg)/[step]/page.tsx`, `app/quizer/[slug]/layout.tsx`, `app/quiz/layout.tsx` og `app/quiz/[step]/page.tsx`, som bare bruker egne klientkomponenter.
- `Flex asChild` virker ikke i Server Components. Bruk `as="hgroup"` o.l.
- `<body className="jkl">` i `app/layout.tsx` er påkrevd for font og farger. Ikke fjern.
- `Flex` mangler `layout`, `center`, `fill` og responsive gaps, og det finnes ingen `Grid`-komponent. Storybook-maler kan ikke kopieres rett. Bruk `display: grid` eller media queries.
- Rare byggefeil (`Invariant: no direct app page entry found`, manglende `.nft.json`, stilendring som ikke slår inn): `rm -rf .next out`, bygg på nytt.
- Ingen `basePath`. Nettstedet ligger på rota av `fremtind.games` (`public/CNAME`). Se [docs/deploy.md](docs/deploy.md) før du endrer det.
- `public/fonts/` er gitignorert og genereres av `prebuild`. Ikke commit den, og ikke fjern hooken.
- Spørsmåls-id-er må være globalt unike på tvers av quizer og må aldri endres: backend-statistikken bruker dem som nøkler. `pnpm check` håndhever det.
- `opens`/`closes` håndheves bare i nettleseren (`QuizGate`, forsiden) og kan omgås med enhetens klokke. Datoene må ha tidssone-offset.
- `/quiz/…` er gamle URL-er som må fortsette å omdirigere. `app/quiz/[step]` og `app/quizer/[slug]/(steg)/[step]` har hvert sitt segmentnavn på sitt nivå; ikke innfør et annet dynamisk segmentnavn på samme nivå.
- Svar lagres som `string[]` i `sessionStorage`, også for `choice`, `text` og `number`. `number`-svar sammenlignes numerisk. Poeng regnes av `pointsFor` (0–1 per spørsmål, delpoeng på `multi` og `number` med `tolerance`); `isCorrect` betyr full pott.
- Statistikk styres av `NEXT_PUBLIC_API_URL` ved bygg. Uten den skal alt i `src/analytics/` være no-op. Send aldri lagnavn, medlemmer eller fritekst-label.
- Jøkul følger dist-tag `latest` (`^6.3.0`). `ButtonGroup` er fjernet, bruk `src/quiz/ButtonGroup.tsx`.

- PostHog: bare eksplisitte hendelser via `track()` i `src/analytics`. Aldri send lagnavn, medlemsnavn eller fritekst, og aldri lagre noe i cookie/`sessionStorage`/`localStorage` til analyse (ingen samtykkebanner, se docs). Se [docs/arkitektur.md](docs/arkitektur.md#posthog-atferdsanalyse-og-ab-testing).

## Regler

- Jobb direkte mot `main`. `main` er produksjon og deployes til GitHub Pages ved push. Det finnes ingen `dev`-gren og ingen forhåndsvisning.
- Ikke lag pull request uten at brukeren ber om det.
- Små, logiske commits, én endring per commit.
- Endres oppførsel, ruter eller kommandoer: oppdater [README.md](README.md) (og relevant fil i `docs/`) i samme commit.
- Kjør `pnpm verify` før commit, og `pnpm build` og `pnpm a11y` ved endringer i `app/`, `src/` eller konfigurasjon.
- Undersøk Jøkul først: før hver oppgave, sjekk hva Jøkul allerede tilbyr (komponenter, ikoner, logo, tokens, hooks, utilities i `node_modules/@fremtind/jokul/build/es`, og `docs/jokul.md`). Bruk det som finnes i stedet for å lage eget eller kopiere markup. Lag egen løsning bare når Jøkul ikke dekker behovet, og begrunn det.
- Interaktive beslutninger: brukeren eier valgene i design og implementering. Følg skillen `interaktiv`: spør med `ask_user` (ett spørsmål om gangen, med alternativer og anbefaling først) om design, oppførsel, omfang og avveininger i planlegging, implementering og ferdigstilling. Ikke gjett, og ikke spør om det du kan slå opp. Før hver commit med synlige endringer: vis skjermbilder (mobil og desktop) og be om godkjenning.
- Løs globalt, ikke én gang: finn årsaken og rett den der den rammer alle sider. Ingen engangsfikser. Velg i denne rekkefølgen:
    1. Jøkul-komponent, -variant eller -token.
    2. Felles komponent eller prop i `src/ui/` (eller domenemappen, f.eks. `src/quiz/`, `src/contacts/`), som `Page`, `BackLink`, `ButtonGroup bottom` og `ContactPickButton`.
    3. Global regel i `app/globals.scss` når en Jøkul-standard skal være annerledes overalt.
    4. Lokal stil bare når den er unik for siden, med kommentar om hvorfor den ikke kan være felles.

    Når du retter noe, søk etter samme mønster i hele repoet og rett alle forekomster i samme commit. Finnes samme stil, markup eller logikk to steder, trekk den ut før du legger til en tredje.

- Bare Jøkul: verdier i SCSS skal være Jøkul-tokens (også bredder, høyder og brytepunkter), og HTML-elementer Jøkul har komponenter for er forbudt. `pnpm lint` og hooken `.github/hooks/jokul-lint.mjs` håndhever det. Unntak krever disable-kommentar med begrunnelse, og brukeren skal spørres først.
- Minst mulig friksjon: brukeren skal aldri skrive, velge eller huske noe enheten, nettleseren eller appen vet. Bruk skillen `lav-friksjon` (autofyll, import av kontakter og filer, standardverdier, URL-forhåndsutfylling, WCAG 2.2 AA). Alle skjemafelt må ha `autoComplete`; `off` krever begrunnelse. Se [docs/friksjon.md](docs/friksjon.md).
- Aldri `IconButton`: bruk `Button` med `icon` og `aria-label` (oxlint `no-restricted-imports`).
- Temaet (lyst/mørkt) følger systeminnstillingen. Ikke sett `data-theme` på sider; bare QR-forhåndsvisningen tvinger lyst.
- Designskills: ved designarbeid (ny eller endret UI, layout, typografi, farger, animasjon) bruker du skillen `impeccable` (og `frontend-design` som støtte) i `.github/skills/`. Jøkul har alltid forrang: fonter, farger, avstander og komponenter kommer fra Jøkul-tokens, ikke fra skillenes estetiske forslag. En detektor-hook (`.github/hooks/impeccable.json`) kjører etter hver endring i UI-filer. Avvik som skyldes Jøkul legges i `.impeccable/config.json` med begrunnelse i stedet for å «fikses».
