# Jøkul

Oppsett og fallgruver med Jøkul `6.3.0`.

## Oppsett

- **Jøkul** følger dist-tag `latest` (`@fremtind/jokul@latest`). Komponenter importeres per mappe, f.eks. `@fremtind/jokul/button` — det finnes ingen rot-index. Dependabot er satt opp til å ikke oppdatere Jøkul (se `.github/dependabot.yml`).
- **Fonter** kopieres fra pakken til `public/fonts` av `scripts/copy-fonts.mjs`, som kjører automatisk før `dev` og `build`. Jøkul forventer dem på `/fonts`. `public/fonts/` er gitignorert, så bygget i CI er avhengig av at `prebuild` kjører — fjernes den hooken, deployes nettstedet uten fonter og ikoner.

## Bare Jøkul-tokens og komponenter

`pnpm lint` (del av `pnpm verify`) håndhever at designet kommer fra Jøkul. En hook (`.github/hooks/jokul-lint.mjs`) kjører samme sjekk på filer agenten nettopp har endret.

**SCSS** (`stylelint.config.mjs` og `scripts/stylelint-jokul-tokens.mjs`):

- Lengder, tider og farger må være `var(--jkl-…)`. Det gjelder også bredder og høyder: bruk `--jkl-spacing-…`, `--jkl-breakpoint-medium`/`-large` eller `calc()` med tokens, f.eks. `calc(var(--jkl-breakpoint-medium) / 2)`.
- Lov uten token: `0`, `%`, `fr`, `deg`, tall uten enhet (`flex: 1`, `aspect-ratio: 16 / 9`, `opacity`) og nøkkelord (`auto`, `inherit` …).
- `font-*`, `line-height`, `letter-spacing` og `transition-`/`animation-`-langformene må være tokens. I kortformene `transition` og `animation` avvises egne kurver (`ease`, `cubic-bezier()`).
- Hex, navngitte farger og fargefunksjoner (`rgb()`, `hsl()`, `color-mix()` …) er forbudt.
- Media queries skal bruke Jøkuls mixins: `@use "@fremtind/jokul/styles/jkl";` og `@include jkl.from-medium-device { … }`.

**TSX** (`.oxlintrc.json` og `scripts/oxlint-jokul-elements.mjs`): HTML-elementer Jøkul har komponenter for er forbudt i `app/` og `src/`, også via `<Flex as="…">`. Det gjelder `a`, `button`, `input`, `select`, `textarea`, `label`, `h1`–`h6`, `p`, `ul`/`ol`/`li`, tabeller, `img`, `dl`/`dt`/`dd`, `details`/`summary`, `dialog` og `progress`. Feilmeldingen sier hvilken komponent du skal bruke. `Title as="h2"`, `MenuItem as="a"` o.l. er lov, for der rendrer Jøkul elementet. `@fremtind/jokul/icon-button` er forbudt med `no-restricted-imports`: ikonknapper er `Button` med `icon` og `aria-label`.

Dekker ikke Jøkul behovet, spør først. Unntak skrives med begrunnelse rett over linjen, f.eks. `{/* oxlint-disable-next-line fremtind/jokul-elements -- Jøkul har ingen logolenke … */}`.

ESLint er ikke brukt fordi typescript-eslint ikke støtter TypeScript 7. oxlint har egen TSX-parser.

Jøkul-komponenter ligger i `@layer jokul.components`, så klasser fra CSS-moduler vinner uten høyere spesifisitet. Det brukes f.eks. til å fjerne punkttegn på `UnorderedList` i kortrutenettet. `Image` legger bildet absolutt i en boks, og boksen trenger derfor egne mål (f.eks. `aspect-ratio`).

## Fallgruver

- **`"use client"` på sidene.** Jøkul 6.3.0 har ingen `"use client"`-direktiver, så komponentene kan ikke rendres i en Server Component — byggesteget feiler med `useRef is not a function`. Derfor er sidene klientkomponenter, med unntak av `app/quizer/[slug]/(steg)/[step]/page.tsx`, `app/quizer/[slug]/layout.tsx`, `app/quiz/layout.tsx` og `app/quiz/[step]/page.tsx`, som ikke bruker Jøkul-komponenter selv. Av samme grunn virker ikke `Flex asChild` i en Server Component (Slot kloner barnet med en `ref`); bruk `as="hgroup"` o.l. i stedet.
- **`<body className="jkl">` er påkrevd.** Jøkul legger fontfamilie, sidefarge og tekstfarge på klassen `jkl`, ikke på `body` eller `:root`. Uten den arver de 16 komponentene som ikke setter egen `font-family` (`NavLink`, `Breadcrumb`, `Card`, `Expander`, `Help`, `Pagination`, `ProgressBar` …) nettleserfonten. `Title` og `Text` setter fonten selv via `text-style`-miksinen og ser derfor riktige ut uansett, noe som gjør feilen lett å overse.
- **Mangler i `6.3.0`:** `Flex` har ikke `layout`, `center`, `fill` eller responsive gaps, og det finnes ingen `Grid`-komponent. Malene i storybooken (som bygges mot monorepoet) bruker disse, så de kan ikke kopieres rett over. Bruk `display: grid` eller media queries.
- **Bygg:** `next build` tåler ikke et skittent `.next`. Får du `Invariant: no direct app page entry found`, `Cannot find module for page: /_document` eller manglende `.nft.json`, kjør `rm -rf .next out` og bygg på nytt. Samme gjelder hvis en global stilendring ikke slår inn.

Se også [arkitektur.md](arkitektur.md) for bredde på inputfelt og hvordan forsiden er satt sammen.
