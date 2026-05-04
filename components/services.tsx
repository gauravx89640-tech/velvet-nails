import Image from "next/image"

const services = [
  {
    title: "Acrylic",
    image: "/service-acrylic.jpg",
  },
  {
    title: "Overlays",
    image: "/service-overlays.jpg",
  },
  {
    title: "Nail Art",
    image: "/service-nailart.jpg",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-card py-20 px-4">
      <div className="container mx-auto">
        {/* Heading */}
        <h2 className="text-center mb-12">
          <span className="font-serif text-5xl md:text-6xl font-bold">Popular</span>
          <span className="font-serif text-5xl md:text-6xl font-light ml-3">Services</span>
        </h2>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
