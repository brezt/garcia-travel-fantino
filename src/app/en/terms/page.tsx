import { LegalView, legalMetadata } from "@/views/LegalViews";

export const metadata = legalMetadata("terms", "en");

export default function Page() {
  return <LegalView kind="terms" locale={"en"} />;
}
