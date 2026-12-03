import Image from "next/image";
import type { ContentPage } from "@/lib/travel-content";

type CardImageProps = {
  page: ContentPage;
  sizes: string;
};

/**
 * Imagen de una tarjeta de destino o promoción.
 * - Si la promoción tiene flyer, se muestra entero (sin recortar el texto), sobre
 *   un fondo hecho con el mismo flyer difuminado, para que flyers verticales,
 *   cuadrados u horizontales queden bien en la misma cuadrícula.
 * - Si no, se usa la foto principal recortada como siempre.
 */
const CardImage = ({ page, sizes }: CardImageProps) => {
  if (page.promoImage) {
    return (
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-navy">
        <Image
          src={page.promoImage}
          alt=""
          aria-hidden
          fill
          sizes="64px"
          className="scale-125 object-cover opacity-60 blur-2xl"
        />
        <Image
          src={page.promoImage}
          alt={page.imageAlt}
          fill
          sizes={sizes}
          className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative h-56 overflow-hidden">
      <Image
        src={page.heroImage}
        alt={page.imageAlt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
};

export default CardImage;
