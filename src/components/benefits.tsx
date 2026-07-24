import {
  Backpack,
  ShieldCheck,
  Snowflake,
  Speaker,
  type LucideIcon,
} from "lucide-react";
import { product } from "@/data/product";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const icons: Record<(typeof product.benefits)[number]["icon"], LucideIcon> = {
  snowflake: Snowflake,
  speaker: Speaker,
  shield: ShieldCheck,
  pack: Backpack,
};

export function Benefits() {
  return (
    <section id="benefits" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Why Flow Cooler"
            title="Built for cold, sound, and the long haul"
            description="Outdoor-ready performance for camping, travel, and everyday multifunction use."
          />
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {product.benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon];
            return (
              <FadeIn key={benefit.title} delayMs={index * 70}>
                <Card className="h-full border-border/80 bg-white shadow-none ring-0">
                  <CardHeader className="gap-4">
                    <div className="flex size-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <CardTitle className="font-display text-xl tracking-tight">
                      {benefit.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {benefit.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
