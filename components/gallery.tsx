import Image from "next/image"

const galleryImages = [
  { src: "/gallery-1.jpg", alt: "French tip nail art" },
  { src: "/gallery-2.jpg", alt: "Floral nail design" },
  { src: "/gallery-3.jpg", alt: "Minimalist nail art" },
  { src: "/gallery-4.jpg", alt: "Glitter accent nails" },
  { src: "/gallery-5.jpg", alt: "Classic red manicure" },
  { src: "/gallery-6.jpg", alt: "Abstract nail design" },
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-20 px-4">
      <div className="container mx-auto">
        {/* Heading */}
        <h2 className="font-serif text-5xl md:text-6xl font-bold mb-12 text-center">
          The Work
        </h2>

        {/* Gallery Grid */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[3/4] w-64 md:w-72 shrink-0 rounded-xl overflow-hidden snap-center"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
