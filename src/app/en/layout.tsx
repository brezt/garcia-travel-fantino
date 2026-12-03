import type { Metadata } from "next";
import SiteRoot from "@/components/layout/SiteRoot";
import { siteMetadata } from "@/lib/site-metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("en");

/** Layout raíz de la web en inglés (/en). */
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteRoot locale={"en"}>{children}</SiteRoot>;
}
