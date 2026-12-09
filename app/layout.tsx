import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PostHogInit } from "@/analytics/PostHogInit";
import { applyStoredBrandScript } from "@/brand";
import { SiteFooter } from "@/ui/SiteFooter";
import { SiteHeader } from "@/ui/SiteHeader";
import "./globals.scss";

export const metadata: Metadata = {
    title: "fremtind.games",
    description: "En quiz om Norge og Sveriges popkultur og historie, bygget med Jøkul.",
    icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
    <html lang="nb" suppressHydrationWarning>
        <head>
            <script dangerouslySetInnerHTML={{ __html: applyStoredBrandScript }} />
        </head>
        {/* Jøkul legger fontfamilie, sidefarge og tekstfarge på klassen `jkl`,
            ikke på `body`. Uten den arver komponenter som ikke setter egen
            font-family (NavLink, Breadcrumb, Card, Expander …) nettleserfonten. */}
        <body className="jkl">
            <PostHogInit />
            <SiteHeader />
            {children}
            <SiteFooter />
        </body>
    </html>
);

export default RootLayout;
