import BlogView, { blogMetadata } from "@/views/BlogView";

export const revalidate = 60;

export const generateMetadata = () => blogMetadata("en");

export default function Page() {
  return <BlogView locale={"en"} />;
}
