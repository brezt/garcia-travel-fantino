import { ContentListView, contentListMetadata } from "@/views/ContentViews";

export const revalidate = 60;

export const metadata = contentListMetadata("packages", "en");

export default function Page() {
  return <ContentListView kind="packages" locale={"en"} />;
}
