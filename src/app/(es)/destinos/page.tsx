import { ContentListView, contentListMetadata } from "@/views/ContentViews";

export const revalidate = 60;

export const metadata = contentListMetadata("destinations", "es");

export default function Page() {
  return <ContentListView kind="destinations" locale={"es"} />;
}
