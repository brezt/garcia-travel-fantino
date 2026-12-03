import type { Metadata } from "next";
import SiteRoot from "@/components/layout/SiteRoot";
import { siteMetadata } from "@/lib/site-metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("es");

/** Layout raíz de la web en español. */
export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteRoot locale={"es"}>{children}</SiteRoot>;
}
