import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";

interface LandingPageProps {
  h1: string;
  intro: string;
  category: string;
  features: string[];
  faqs: { question: string; answer: string }[];
}

export function LandingPage({ h1, intro, category, features, faqs }: LandingPageProps) {
  const matching = products.filter((product) => product.category === category).slice(0, 8);

  return (
    <main className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-dark-800 to-brand-900 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
            {h1}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">{intro}</p>
          <Link href="/contact" className="btn-primary mt-8 inline-flex items-center">
            Get a Free Quotation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Customization options</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature} className="glass-card rounded-xl p-5 text-sm font-medium">
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {matching.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold">Completed work examples</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {matching.map((product) => (
                <article key={product.id} className="overflow-hidden rounded-xl border border-border/50 bg-card">
                  <div className="relative aspect-[4/3]">
                    <Image src={product.image} alt={product.description} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{product.name}</h3>
                    <Link href="/contact" className="mt-3 inline-block text-sm text-brand-400">Request a similar design</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-border/50 p-5">
                <summary className="cursor-pointer font-semibold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/contact" className="btn-primary">Discuss Your Design</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
