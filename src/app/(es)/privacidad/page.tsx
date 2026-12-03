import { LegalView, legalMetadata } from "@/views/LegalViews";

export const metadata = legalMetadata("privacy", "es");

export default function Page() {
  return <LegalView kind="privacy" locale={"es"} />;
}
