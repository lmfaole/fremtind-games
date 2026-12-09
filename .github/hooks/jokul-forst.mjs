// Blokkerer endringer i UI-kode til agenten har undersøkt Jøkul i sesjonen (se AGENTS.md).
// Svikter åpent: uventet input eller feil skal aldri stoppe agenten.
import { existsSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const WRITE_TOOLS = new Set(["edit", "create", "str_replace_editor", "apply_patch"]);
// Matches mot argumentene som tekst (JSON), så ingen `$`-forankring. Backslash dekker Windows-stier.
const UI_FILE = /[\\/"](app|src)[\\/][^"]*\.(tsx|scss)\b/;

const read = async () => {
    let raw = "";
    for await (const chunk of process.stdin) raw += chunk;
    return JSON.parse(raw);
};

try {
    const input = await read();
    const tool = String(input.toolName ?? input.tool_name ?? "");
    const args = input.toolArgs ?? input.tool_input ?? "";
    const text = typeof args === "string" ? args : JSON.stringify(args);
    const session = String(input.sessionId ?? input.session_id ?? "ukjent").replace(/\W/g, "");
    const marker = join(tmpdir(), `fremtind-games-jokul-${session}`);

    if (!WRITE_TOOLS.has(tool)) {
        // Lesing, søk og kommandoer som berører Jøkul teller som undersøkelse.
        if (/jokul/i.test(text)) writeFileSync(marker, "");
    } else if (UI_FILE.test(text) && !existsSync(marker)) {
        console.log(
            JSON.stringify({
                permissionDecision: "deny",
                permissionDecisionReason:
                    "Undersøk Jøkul først (AGENTS.md): søk i node_modules/@fremtind/jokul/build/es og docs/jokul.md etter komponenter, logo, ikoner og tokens du kan bruke, før du endrer UI-kode. Spør brukeren hvis noe er uklart.",
            }),
        );
    }
} catch {
    // Åpen svikt, se over.
}
