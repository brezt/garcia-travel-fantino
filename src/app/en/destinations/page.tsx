import { ContentListView, contentListMetadata } from "@/views/ContentViews";

export const revalidate = 60;

export const metadata = contentListMetadata("destinations", "en");

export default function Page() {
  return <ContentListView kind="destinations" locale={"en"} />;
}
