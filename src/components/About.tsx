export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <h3 className="font-display text-3xl text-white md:text-4xl">
            Strategy-led creative that keeps your brand three steps ahead.
          </h3>
          <p className="text-sm text-slate-300 md:text-base">
            Ahmed Elfar is an award-nominated digital marketing specialist who thrives at the intersection of performance and storytelling. From architecting high-converting websites to directing full-funnel campaigns, his work is anchored in consumer insight and measurable business outcomes.
          </p>
          <p className="text-sm text-slate-300 md:text-base">
            He partners with founders, marketing leads, and creative teams to transform ambitious ideas into scalable, repeatable growth engines. His approach blends audience research, channel experimentation, and meticulously designed touchpoints that resonate across every stage of the customer journey.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                label: 'Core Skills',
                value:
                  'Performance Marketing, CRO, Email Automation, Web Design, Brand Positioning, Analytics'
              },
              {
                label: 'Tools & Platforms',
                value: 'Meta Ads, Google Ads, HubSpot, Klaviyo, Webflow, Shopify, GA4, Looker Studio'
              }
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {item.label}
                </span>
                <p className="mt-2 text-sm text-slate-200">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-200">
              "Ahmed seamlessly bridges creative and performance. Whether we\'re mapping customer journeys or iterating on campaign creative, he leads with clarity and keeps the team excited about what comes next."
            </p>
            <div className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">
              — Marwa Helal, VP Marketing at Emerge Labs
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-200">
              Outside of work, Ahmed mentors early-stage founders, speaks at marketing meetups, and experiments with motion design to translate data into persuasive narratives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
