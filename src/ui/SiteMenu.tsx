// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { HamburgerIcon } from "@fremtind/jokul/icon";
import { IconButton } from "@fremtind/jokul/icon-button";
import { Menu, MenuDivider, MenuItem } from "@fremtind/jokul/menu";
import { quizzes } from "@/quizzes";
import { tools } from "@/tools";

/**
 * Hamburgermeny med forsiden, alle quizer og alle verktøy. Listene leses fra registrene, så nye
 * quizer og verktøy dukker opp her uten ekstra arbeid.
 */
export const SiteMenu = () => (
    <Menu
        triggerElement={
            <IconButton aria-label="Meny">
                <HamburgerIcon />
            </IconButton>
        }
        initialPlacement="bottom-end"
    >
        <MenuItem as="a" href="/">
            Forside
        </MenuItem>
        <MenuDivider />
        {quizzes.map((quiz) => (
            <MenuItem key={quiz.slug} as="a" href={`/quizer/${quiz.slug}/`}>
                {quiz.title}
            </MenuItem>
        ))}
        <MenuDivider />
        {tools.map((tool) => (
            <MenuItem key={tool.slug} as="a" href={tool.href}>
                {tool.title}
            </MenuItem>
        ))}
    </Menu>
);
