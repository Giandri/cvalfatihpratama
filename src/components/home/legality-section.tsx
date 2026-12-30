import { Section } from "@/components/ui/section";
import { LegalCarousel } from "@/components/ui/legal-carousel";
import { company } from "@/content/company";

export function LegalitySection() {
  return (
    <Section theme="white">
      <LegalCarousel items={company.legality} />
    </Section>
  );
}
