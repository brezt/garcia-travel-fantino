import type { Metadata } from "next";
import SiteRoot from "@/components/layout/SiteRoot";
import NotFoundView, { notFoundMetadata } from "@/views/NotFoundView";
import "./globals.css";

/**
 * 404 de cualquier dirección que no existe. Hace falta porque la web tiene dos
 * layouts raíz (español e inglés) y el panel /admin. Se muestra en español, con el
 * selector de idioma apuntando a la portada en inglés.
 */
export const metadata: Metadata = notFoundMetadata("es");

export default function GlobalNotFound() {
  return (
    <SiteRoot locale="es">
      <NotFoundView locale="es" />
    </SiteRoot>
  );
}
