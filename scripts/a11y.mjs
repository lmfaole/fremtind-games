// Kjører pa11y-ci (axe og HTML_CodeSniffer, WCAG 2 AA) mot den statiske eksporten i out/.
// Krever `pnpm build` først. Bruker systemets Chrome (CHROME_PATH), så puppeteer slipper å laste ned sin egen.
import { spawn } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..");
const out = join(root, "out");
const chrome = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";

if (!existsSync(out)) {
    console.error("Fant ikke out/. Kjør pnpm build først.");
    process.exit(1);
}
if (!existsSync(chrome)) {
    console.error(`Fant ikke Chrome på ${chrome}. Sett CHROME_PATH.`);
    process.exit(1);
}

const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".ico": "image/x-icon",
    ".txt": "text/plain",
};

const server = createServer((request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname));
    let file = join(out, path);
    if (!file.startsWith(out)) {
        response.writeHead(403).end();
        return;
    }
    if (path.endsWith("/")) file = join(file, "index.html");
    if (!existsSync(file)) {
        response.writeHead(404).end();
        return;
    }
    response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    response.end(readFileSync(file));
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

// Ett utvalg som dekker alle sidetyper: forsiden, verktøy, og flyten i hver quiz.
const quizzes = readdirSync(join(out, "quizer"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
const paths = [
    "/",
    "/qr/",
    "/personvern/",
    ...quizzes.flatMap((slug) => [
        `/quizer/${slug}/`,
        `/quizer/${slug}/lag/`,
        `/quizer/${slug}/medlemmer/`,
        `/quizer/${slug}/1/`,
    ]),
];

const config = join(tmpdir(), `pa11yci-${process.pid}.json`);
writeFileSync(
    config,
    JSON.stringify({
        defaults: {
            standard: "WCAG2AA",
            runners: ["axe", "htmlcs"],
            // axe-funn den ikke klarer å avgjøre (f.eks. ikonfonter og aria-controls mot en lukket
            // Jøkul-meny) blir advarsler. Reelle brudd er fortsatt feil.
            levelCapWhenNeedsReview: "warning",
            timeout: 30000,
            wait: 500,
            chromeLaunchConfig: { executablePath: chrome, args: ["--no-sandbox"] },
        },
        urls: paths.map((path) => `${base}${path}`),
    }),
);

// Asynkront, så serveren i samme prosess kan svare mens pa11y kjører.
const child = spawn("pa11y-ci", ["--config", config], { stdio: "inherit" });
child.on("exit", (code) => {
    server.close();
    process.exit(code ?? 1);
});
