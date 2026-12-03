import { LegalView, legalMetadata } from "@/views/LegalViews";

export const metadata = legalMetadata("privacy", "en");

export default function Page() {
  return <LegalView kind="privacy" locale={"en"} />;
}
