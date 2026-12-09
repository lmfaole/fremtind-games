// Kjører Jøkul-lintene (stylelint og oxlint) på UI-filer rett etter at agenten har
// endret dem, og legger feilene tilbake i samtalen. Da rettes token- og
// elementbrudd med en gang, ikke først når `pnpm verify` feiler.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

const WRITE_TOOLS = new Set(["edit", "create", "str_replace_editor", "apply_patch"]);
const UI_FILE = /(?:^|[\s"'*:])((?:[^\s"'*:]*\/)?(?:app|src)\/[^\s"'*:]+\.(?:tsx|scss))/g;

const read = async () => {
    let raw = "";
    for await (const chunk of process.stdin) raw += chunk;
    return JSON.parse(raw);
};

const run = (root, bin, args) => {
    try {
        execFileSync(join(root, "node_modules", ".bin", bin), args, {
            cwd: root,
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
            timeout: 20_000,
        });
        return "";
    } catch (error) {
        return `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    }
};

try {
    const input = await read();
    const tool = String(input.toolName ?? input.tool_name ?? "");
    if (!WRITE_TOOLS.has(tool)) process.exit(0);

    const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
        cwd: input.cwd ?? process.cwd(),
        encoding: "utf8",
    }).trim();
    const args = input.toolArgs ?? input.tool_input ?? "";
    const text = typeof args === "string" ? args : JSON.stringify(args);

    const files = new Set();
    for (const [, path] of text.matchAll(UI_FILE)) {
        const file = isAbsolute(path) ? relative(root, path) : path;
        if (!file.startsWith("..") && existsSync(join(root, file))) files.add(file);
    }
    if (files.size === 0) process.exit(0);

    const scss = [...files].filter((file) => file.endsWith(".scss"));
    const tsx = [...files].filter((file) => file.endsWith(".tsx"));
    const output = [
        scss.length > 0 && run(root, "stylelint", ["--formatter", "unix", ...scss]),
        tsx.length > 0 && run(root, "oxlint", ["--format", "unix", "--deny-warnings", ...tsx]),
    ]
        .filter(Boolean)
        .join("\n");

    if (output) {
        console.log(
            JSON.stringify({
                additionalContext: `Jøkul-lint (pnpm lint) fant brudd i filene du nettopp endret. Rett dem før du går videre: bruk Jøkul-tokens og Jøkul-komponenter (se docs/jokul.md#bare-jøkul-tokens-og-komponenter). Spør brukeren hvis Jøkul ikke dekker behovet.\n${output}`,
            }),
        );
    }
} catch {
    // En hook som feiler skal aldri stoppe agenten.
}
