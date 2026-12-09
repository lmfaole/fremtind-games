// Stylelint-regel som bare slipper gjennom verdier fra Jøkul. Lengder, tider og
// farger skal komme fra `var(--jkl-…)`, og media queries fra Jøkuls mixins
// (`jkl.from-medium-device` o.l.), så designet følger Jøkul og ikke egne tall.
import stylelint from "stylelint";
import valueParser from "postcss-value-parser";

const ruleName = "fremtind/jokul-tokens";

const messages = stylelint.utils.ruleMessages(ruleName, {
    dimension: (value) =>
        `«${value}» er ikke et Jøkul-token. Bruk var(--jkl-…): spacing, border, breakpoint, motion o.l. calc() med tokens er lov.`,
    easing: (value) => `«${value}» er ikke et Jøkul-token. Bruk var(--jkl-motion-easing-…).`,
    hex: (value) => `«${value}» er ikke et Jøkul-token. Bruk var(--jkl-color-…).`,
    tokenOnly: (prop, value) =>
        `«${prop}: ${value}» må være et Jøkul-token, f.eks. var(--jkl-${tokenHint(prop)}-…).`,
    media: (params) =>
        `«${params}» har egne brytepunkter. Bruk Jøkuls mixins, f.eks. @include jkl.from-medium-device.`,
});

// Enheter som er relative til forelderen eller rutenettet, og derfor ikke kan være tokens.
const allowedUnits = new Set(["%", "fr", "deg", "turn"]);
const globalKeywords = new Set(["inherit", "initial", "unset", "revert", "revert-layer", "normal"]);

// Typografi og bevegelse har egne token-familier i Jøkul. Her er heller ikke tall uten enhet lov.
const tokenOnly = [
    /^font(-family|-weight|-size)?$/,
    /^line-height$/,
    /^letter-spacing$/,
    /^(transition|animation)-(duration|delay|timing-function)$/,
];

// Kortformene kan inneholde egenskapsnavn o.l., så der fanges bare egne kurver. Tider fanges som lengder.
const motionShorthand = /^(transition|animation)$/;
const easingKeywords = /^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/i;
const easingFunctions = /^(cubic-bezier|steps|linear)$/i;

const tokenHint = (prop) =>
    /^(transition|animation)/.test(prop)
        ? "motion"
        : prop === "line-height"
          ? "line-height"
          : prop.replace(/^font$/, "font-size");

const isDimension = (word) => {
    const parsed = valueParser.unit(word);
    return parsed && parsed.unit !== "" && Number(parsed.number) !== 0
        ? !allowedUnits.has(parsed.unit.toLowerCase())
        : false;
};

const findDimension = (value) => {
    let found;
    valueParser(value).walk((node) => {
        if (found) return false;
        if (node.type === "function" && node.value === "var") return false;
        if (node.type === "word" && isDimension(node.value)) found = node.value;
        return undefined;
    });
    return found;
};

const ruleFunction = (enabled) => (root, result) => {
    if (!enabled) return;

    root.walkDecls((decl) => {
        const prop = decl.prop.toLowerCase();
        const value = decl.value;

        if (tokenOnly.some((pattern) => pattern.test(prop))) {
            const parsed = valueParser(value);
            const ok = parsed.nodes.every(
                (node) =>
                    node.type === "space" ||
                    node.type === "div" ||
                    (node.type === "function" && node.value === "var") ||
                    (node.type === "word" && globalKeywords.has(node.value.toLowerCase())),
            );
            if (!ok) {
                stylelint.utils.report({
                    ruleName,
                    result,
                    node: decl,
                    message: messages.tokenOnly(prop, value),
                    word: value,
                });
            }
            return;
        }

        valueParser(value).walk((node) => {
            if (node.type === "function" && node.value === "var") return false;
            const isEasing =
                motionShorthand.test(prop) &&
                ((node.type === "word" && easingKeywords.test(node.value)) ||
                    (node.type === "function" && easingFunctions.test(node.value)));
            if (isEasing) {
                stylelint.utils.report({
                    ruleName,
                    result,
                    node: decl,
                    message: messages.easing(node.value),
                    word: node.value,
                });
                return false;
            }
            if (node.type !== "word") return undefined;
            if (/^#[0-9a-f]{3,8}$/i.test(node.value)) {
                stylelint.utils.report({
                    ruleName,
                    result,
                    node: decl,
                    message: messages.hex(node.value),
                    word: node.value,
                });
            } else if (isDimension(node.value)) {
                stylelint.utils.report({
                    ruleName,
                    result,
                    node: decl,
                    message: messages.dimension(node.value),
                    word: node.value,
                });
            }
            return undefined;
        });
    });

    root.walkAtRules(/^(media|container|include)$/i, (atRule) => {
        const dimension = findDimension(atRule.params);
        if (!dimension) return;
        stylelint.utils.report({
            ruleName,
            result,
            node: atRule,
            message:
                atRule.name === "include"
                    ? messages.dimension(dimension)
                    : messages.media(atRule.params),
            word: dimension,
        });
    });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;

export default stylelint.createPlugin(ruleName, ruleFunction);
