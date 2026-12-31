import { NotFoundContent } from "@/components/NotFoundContent";

// Shown for addresses like /xyz, which look like a language page but are not one.
export default function LanguageNotFound() {
  return <NotFoundContent />;
}
