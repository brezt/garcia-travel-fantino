import BlogView, { blogMetadata } from "@/views/BlogView";

export const revalidate = 60;

export const generateMetadata = () => blogMetadata("es");

export default function Page() {
  return <BlogView locale={"es"} />;
}
