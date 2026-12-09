// oxlint-regler for minst mulig friksjon: brukeren skal slippe å skrive det
// nettleseren eller enheten allerede vet. Se docs/friksjon.md.

const fields = new Set(["TextInput", "NumberInput", "TextArea", "input", "textarea"]);

const attribute = (node, name) =>
    node.attributes.find(
        (attr) =>
            attr.type === "JSXAttribute" &&
            attr.name?.type === "JSXIdentifier" &&
            attr.name.name === name,
    );

const literal = (attr) => {
    const value = attr?.value;
    if (value?.type === "Literal") return value.value;
    if (value?.type === "JSXExpressionContainer" && value.expression.type === "Literal") {
        return value.expression.value;
    }
    return undefined;
};

const autocomplete = {
    meta: {
        type: "suggestion",
        docs: { description: "Skjemafelt må si fra til nettleseren hva den kan fylle ut." },
        schema: [],
    },
    create(context) {
        return {
            JSXOpeningElement(node) {
                if (node.name.type !== "JSXIdentifier" || !fields.has(node.name.name)) return;
                const attr = attribute(node, "autoComplete");

                if (!attr) {
                    context.report({
                        node,
                        message:
                            "Sett autoComplete (f.eks. name, email, tel, organization, url), så nettleseren kan fylle ut feltet.",
                    });
                    return;
                }

                if (literal(attr) === "off") {
                    context.report({
                        node: attr,
                        message:
                            'autoComplete="off" gir brukeren mer å skrive. Bruk et autofyll-token, eller begrunn unntaket med en disable-kommentar.',
                    });
                }
            },
        };
    },
};

export default {
    meta: { name: "friksjon" },
    rules: { autocomplete },
};
