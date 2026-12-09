// Jøkul 6.3.0 har ingen "use client"-direktiver, så komponentene kan ikke
// rendres i en Server Component.
"use client";
import { Flex } from "@fremtind/jokul/flex";
import { NavLink } from "@fremtind/jokul/nav-link";
import { Text, Title } from "@fremtind/jokul/typography";
import styles from "./page.module.scss";

const Personvern = () => (
    <main className={styles.page}>
        <Flex direction="column" gap="m">
            <NavLink as="a" href="/" back className={styles.back}>
                Til forsiden
            </NavLink>
            <Title as="h1" size="l">
                Personvern
            </Title>
            <Text>
                Quizen samler inn anonym statistikk for å vise hvor mange som har svart hva, og for
                å forbedre selve quizen. Vi lagrer ingenting i nettleseren din til dette formålet,
                og vi bruker ikke cookies.
            </Text>
            <Title as="h2" size="m">
                Det vi samler inn
            </Title>
            <Text>
                Hvilke sider som vises, hvilke spørsmål som besvares eller hoppes over, om svaret
                var riktig, og poengsummen. Svarene sendes uten lagnavn, medlemsnavn og annen tekst
                du skriver. Hver gjennomspilling får en tilfeldig id som bare finnes mens siden er
                åpen, og som ikke kan knyttes til deg. IP-adressen din lagres ikke.
            </Text>
            <Title as="h2" size="m">
                Det som blir værende i nettleseren din
            </Title>
            <Text>
                Svarene dine, lagnavn og medlemmer lagres i nettleseren (sessionStorage) mens du
                spiller, slik at en refresh ikke starter quizen på nytt. Det siste laget fyller ut
                neste quiz i samme fane, og forsvinner når fanen lukkes. Når du er ferdig, lagres
                svarene dine også varig i nettleseren (localStorage), slik at quizen bare kan tas én
                gang og du kan se resultatet ditt igjen. Valgt merkevare lagres også. Dette forlater
                aldri enheten din.
            </Text>
            <Title as="h2" size="m">
                Verktøy
            </Title>
            <Text>
                Statistikken om svar lagres i en database hos Cloudflare. Atferdsanalysen går til
                PostHog (EU-region). Lagnavn og medlemmer forlater aldri enheten din. Kontakter du
                henter fra telefonen eller fra et kontaktkort, leses bare i nettleseren og sendes
                ingen steder.
            </Text>
        </Flex>
    </main>
);

export default Personvern;
