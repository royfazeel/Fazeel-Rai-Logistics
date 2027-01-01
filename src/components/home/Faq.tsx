import { Phone } from "lucide-react";
import { buildFaqPageSchema } from "@/lib/faq-schema";
import { contact } from "@/lib/home-content";
import { HOME_FAQS } from "@/lib/home-faqs";
import { FaqList } from "./FaqList";
import { Reveal } from "./motion";
import { Arrow, Btn, SectionHead } from "./ui";

/**
 * Questions and answers. The same list feeds the visible answers and the
 * FAQ structured data, so the two can never disagree.
 */
export function Faq() {
  const schema = buildFaqPageSchema(HOME_FAQS);

  return (
    <section id="faq" aria-labelledby="faq-title" className="rh-sheet bg-paper-2 py-20 text-ink sm:py-28">
      {schema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <div className="rh-wrap grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            id="faq-title"
            tone="light"
            index="10"
            eyebrow="Questions? We have answers"
            title={["Frequently asked", { accent: "questions" }]}
            lead="Still deciding? Talk to a real dispatcher before signing anything."
          />
          <Reveal delay={0.25} y={16} className="mt-8 flex flex-wrap gap-3">
            <Btn href={contact.phoneHref} variant="dark" location="home_faq">
              <Phone aria-hidden />
              {contact.phoneDisplay}
            </Btn>
            <Btn href="/faq" variant="outline">
              View all FAQs
              <Arrow />
            </Btn>
          </Reveal>
        </div>

        <div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </div>
    </section>
  );
}
