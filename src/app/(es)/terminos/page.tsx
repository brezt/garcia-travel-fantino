import { LegalView, legalMetadata } from "@/views/LegalViews";

export const metadata = legalMetadata("terms", "es");

export default function Page() {
  return <LegalView kind="terms" locale={"es"} />;
}
