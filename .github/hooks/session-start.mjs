// Minner agenten på reglene i AGENTS.md ved hver ny sesjon.
const context = [
    "Regler for dette repoet (AGENTS.md):",
    "1. Undersøk Jøkul først: før hver oppgave, sjekk hva Jøkul tilbyr (komponenter, ikoner, logo, tokens, hooks, utilities i node_modules/@fremtind/jokul/build/es og docs/jokul.md). Bruk det som finnes i stedet for å lage eget eller kopiere markup.",
    "2. Spør underveis: bruk ask_user, ett spørsmål om gangen, i planlegging, implementering og ferdigstilling. Ikke gjett ved uklare krav eller designvalg.",
    "Endringer i .tsx/.scss under app/ og src/ blokkeres til Jøkul er undersøkt i sesjonen.",
].join("\n");

console.log(JSON.stringify({ additionalContext: context }));
