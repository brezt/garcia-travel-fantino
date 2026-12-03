import type { Metadata } from "next";
import PostView, { postMetadata, postStaticParams } from "@/views/PostView";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export const generateStaticParams = () => postStaticParams("es");

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => postMetadata((await params).slug, "es");

export default async function Page({ params }: Props) {
  return <PostView slug={(await params).slug} locale={"es"} />;
}
