import type { Metadata } from "next";
import { ContentDetailView, contentMetadata, contentStaticParams } from "@/views/ContentViews";

type Props = { params: Promise<{ slug: string }> };

// Se regenera como mucho cada minuto (y al momento con el webhook del panel).
export const revalidate = 60;

export const generateStaticParams = () => contentStaticParams("destination");

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  contentMetadata("destination", (await params).slug, "es");

export default async function Page({ params }: Props) {
  return <ContentDetailView kind="destination" slug={(await params).slug} locale={"es"} />;
}
