import "../globals.css";

/** Layout raíz del panel /admin (Sanity Studio), aparte de la web pública. */
export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning className="font-inter antialiased min-h-full">
        {children}
      </body>
    </html>
  );
}
