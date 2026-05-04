const reasons = [
  {
    number: "01",
    title: "Disappointed by other salons?",
    description:
      "At Velvet Nails, every set is crafted with precision and care. No rushing, no cutting corners — just flawless results every time.",
  },
  {
    number: "02",
    title: "A private studio, just for you.",
    description:
      "No waiting rooms, no noise. Just a calm, luxurious one-on-one experience tailored entirely to you.",
  },
  {
    number: "03",
    title: "Nails that actually last.",
    description:
      "Using premium products and proper technique, your nails will stay beautiful for weeks — not days.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="bg-card py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {reasons.map((reason) => (
          <div
            key={reason.number}
            className="flex gap-6 md:gap-10 py-12 border-b border-border last:border-b-0"
          >
            {/* Number */}
            <span className="font-serif text-6xl md:text-8xl font-extralight text-muted-foreground/50 shrink-0">
              {reason.number}
            </span>

            {/* Content */}
            <div className="pt-2 md:pt-4">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-3">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xl">
                {reason.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
