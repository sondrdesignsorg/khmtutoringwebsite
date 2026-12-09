import { HOME_FAQS } from '@/lib/home/faqs';

export function HomeFaq() {
  return (
    <section aria-labelledby="home-faq-heading" className="bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 id="home-faq-heading" className="mb-8 text-center text-2xl font-heading font-bold md:text-3xl">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {HOME_FAQS.map(({ question, answer }) => (
            <details key={question} className="rounded-2xl border border-border bg-background">
              <summary className="cursor-pointer p-5 font-semibold">{question}</summary>
              <p className="border-t border-border px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
