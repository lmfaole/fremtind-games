// Minner agenten på reglene i AGENTS.md ved hver ny sesjon.
const context = [
    "Regler for dette repoet (AGENTS.md):",
    "1. Undersøk Jøkul først: før hver oppgave, sjekk hva Jøkul tilbyr (komponenter, ikoner, logo, tokens, hooks, utilities i node_modules/@fremtind/jokul/build/es og docs/jokul.md). Bruk det som finnes i stedet for å lage eget eller kopiere markup.",
    "2. Interaktive beslutninger (skillen interaktiv): brukeren eier valgene. Spør med ask_user, ett spørsmål om gangen med alternativer og anbefaling først, om design, oppførsel, omfang og avveininger. Ikke gjett, og ikke spør om det du kan slå opp. Før hver commit med synlige endringer: vis skjermbilder på mobil og desktop og be om godkjenning.",
    "3. Designskills: ved designarbeid, bruk skillen impeccable (audit, critique, polish, layout, typeset m.fl.) og frontend-design som støtte, men Jøkul har forrang. Ikke finn på fonter, farger eller avstander utenfor Jøkul-tokens. Etter UI-endringer rapporterer en detektor-hook funn: rett opp det som ikke skyldes Jøkul, og spør brukeren om resten.",
    "4. Bare Jøkul: SCSS-verdier må være Jøkul-tokens (også bredder og brytepunkter, via jkl-mixins), og HTML-elementer Jøkul har komponenter for er forbudt. pnpm lint håndhever det, og en hook linter filene du endrer.",
    "5. Minst mulig friksjon og inkludering: brukeren skal aldri skrive, velge eller huske noe enheten, nettleseren eller appen allerede vet. Bruk skillen lav-friksjon ved UI-arbeid: autofyll, import (kontakter, filer), standardverdier, forhåndsutfylling via URL, WCAG 2.2 AA. Spør før noe lagres varig. Se docs/friksjon.md.",
    "6. Løs globalt, ikke én gang: rett årsaken der den rammer alle sider. Rekkefølge: Jøkul-komponent/token, felles komponent eller prop i src/ui (eller domenemappen), global regel i app/globals.scss, og lokal stil bare når den er unik for siden (med begrunnelse). Søk etter samme mønster i hele repoet og rett alle forekomster i samme commit. Finnes noe to steder, trekk det ut før du legger til et tredje.",
    "Endringer i .tsx/.scss under app/ og src/ blokkeres til Jøkul er undersøkt i sesjonen.",
].join("\n");

console.log(JSON.stringify({ additionalContext: context }));
