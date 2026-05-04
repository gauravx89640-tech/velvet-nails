import Image from "next/image"

export function Hero() {
  return (
    <section id="home" className="min-h-[80vh] flex flex-col lg:flex-row">
      {/* Left Content */}
      <div className="flex-1 bg-background flex items-center justify-center px-8 py-16 lg:py-0 order-2 lg:order-1">
        <div className="max-w-lg">
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
            Book in minutes.
            <br />
            <span className="font-light">Love for weeks.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md">
            Wilmington, NC&apos;s private nail studio. No crowds. No rush. Just long-lasting nails you&apos;ll love.
          </p>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 bg-accent/30 min-h-[50vh] lg:min-h-full relative order-1 lg:order-2 overflow-hidden">
        <Image
          src="/hero-nails.jpg"
          alt="Beautiful nail art design"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  )
}
