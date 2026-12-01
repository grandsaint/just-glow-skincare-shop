import { Star } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-peach/60 py-16 md:py-24" aria-labelledby="reviews-heading">
      <div className="container-shop">
        <SectionHeading eyebrow="KIND WORDS" script="Loved by our community" title="What Our Customers Say" intro="A few words from people who have shopped with JUST GLOW." />
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-5">
          {testimonials.map((t) => (
            <article key={t.name} className="flex w-[80%] shrink-0 snap-center flex-col rounded-3xl border border-border bg-card p-6 shadow-soft sm:w-[45%] md:w-auto">
              <div className="flex gap-0.5 text-primary" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-foreground/80">“{t.text}”</p>
              <div className="mt-5 border-t border-border pt-4">
                <p className="font-bold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
