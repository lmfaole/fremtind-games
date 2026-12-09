// Se scripts/stylelint-jokul-tokens.mjs og docs/jokul.md#bare-jøkul-tokens-og-komponenter.
export default {
    customSyntax: "postcss-scss",
    plugins: ["./scripts/stylelint-jokul-tokens.mjs"],
    ignoreFiles: ["node_modules/**", ".next/**", "out/**", ".github/skills/**"],
    rules: {
        "fremtind/jokul-tokens": true,
        "color-named": "never",
        "function-disallowed-list": [
            "rgb",
            "rgba",
            "hsl",
            "hsla",
            "hwb",
            "lab",
            "lch",
            "oklab",
            "oklch",
            "color",
            "color-mix",
        ],
    },
};
