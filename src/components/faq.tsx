import { faqEntries } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  const faqs = faqEntries();

  return (
    <section id="faq" className="bg-background py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <FadeIn>
            <h2 className="headline text-[clamp(2.5rem,6vw,4rem)] text-foreground">
              Ask
              <br />
              away
            </h2>
          </FadeIn>

          <FadeIn delayMs={100}>
            <Accordion defaultValue={[faqs[0].question]}>
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="headline py-6 text-lg text-foreground hover:no-underline sm:text-xl">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-muted-foreground">
                    <p className="max-w-2xl leading-relaxed">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
