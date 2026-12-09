// oxlint-regel som forbyr HTML-elementer Jøkul har komponenter for, også via
// `<Flex as="…">`. Jøkul-komponentene gir riktig typografi, fokus og tema.
// `Title as="h1"`, `MenuItem as="a"` o.l. er lov: der er det Jøkul som rendrer.

const components = {
    a: "Link (@fremtind/jokul/link), NavLink (/nav-link) eller LinkList (/link-list)",
    button: "Button (@fremtind/jokul/button), med icon og aria-label for ikonknapper",
    input: "TextInput, NumberInput, Checkbox, RadioButton, DateInput, FileInput eller ToggleSwitch",
    select: "Select (@fremtind/jokul/select)",
    textarea: "TextArea (@fremtind/jokul/text-area)",
    label: "label-propen på Jøkuls skjemakomponenter",
    h1: "Title (@fremtind/jokul/typography)",
    h2: "Title (@fremtind/jokul/typography)",
    h3: "Title (@fremtind/jokul/typography)",
    h4: "Title (@fremtind/jokul/typography)",
    h5: "Title (@fremtind/jokul/typography)",
    h6: "Title (@fremtind/jokul/typography)",
    p: "Text (@fremtind/jokul/typography)",
    ul: "UnorderedList (@fremtind/jokul/list) eller LinkList (/link-list)",
    ol: "OrderedList (@fremtind/jokul/list)",
    li: "ListItem (@fremtind/jokul/list)",
    table: "Table eller DataTable (@fremtind/jokul/table)",
    thead: "TableHead (@fremtind/jokul/table)",
    tbody: "TableBody (@fremtind/jokul/table)",
    tr: "TableRow (@fremtind/jokul/table)",
    th: "TableHeader (@fremtind/jokul/table)",
    td: "TableCell (@fremtind/jokul/table)",
    caption: "TableCaption (@fremtind/jokul/table)",
    img: "Image (@fremtind/jokul/image)",
    dl: "DescriptionList (@fremtind/jokul/description-list)",
    dt: "DescriptionTerm (@fremtind/jokul/description-list)",
    dd: "DescriptionDetail (@fremtind/jokul/description-list)",
    details: "Expander, ExpandablePanel eller Accordion (@fremtind/jokul/expander)",
    summary: "Expander, ExpandablePanel eller Accordion (@fremtind/jokul/expander)",
    dialog: "Modal (@fremtind/jokul/modal)",
    progress: "ProgressBar (@fremtind/jokul/progress-bar)",
};

// Generiske layout-komponenter der `as` bare bytter element, uten Jøkul-stil for det nye elementet.
const layoutComponents = new Set(["Flex"]);

const elementName = (name) => (name.type === "JSXIdentifier" ? name.name : undefined);

const jokulElements = {
    meta: {
        type: "problem",
        docs: { description: "Bruk Jøkul-komponenter i stedet for HTML-elementer Jøkul dekker." },
        schema: [],
    },
    create(context) {
        return {
            JSXOpeningElement(node) {
                const name = elementName(node.name);
                if (!name) return;

                if (Object.hasOwn(components, name)) {
                    context.report({
                        node,
                        message: `<${name}> har en Jøkul-komponent. Bruk ${components[name]}.`,
                    });
                    return;
                }

                if (!layoutComponents.has(name)) return;
                for (const attribute of node.attributes) {
                    if (
                        attribute.type === "JSXAttribute" &&
                        attribute.name.name === "as" &&
                        attribute.value?.type === "Literal" &&
                        Object.hasOwn(components, attribute.value.value)
                    ) {
                        const tag = attribute.value.value;
                        context.report({
                            node: attribute,
                            message: `<${name} as="${tag}"> omgår Jøkul. Bruk ${components[tag]}.`,
                        });
                    }
                }
            },
        };
    },
};

export default {
    meta: { name: "fremtind" },
    rules: { "jokul-elements": jokulElements },
};
