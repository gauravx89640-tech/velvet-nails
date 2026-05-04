import Link from "next/link"

export function Footer() {
  return (
    <footer id="contact" className="bg-background">
      {/* Divider */}
      <div className="container mx-auto px-4">
        <div className="border-t border-border" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4">Contact</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ready to book your appointment? Text me to schedule your session.
            </p>
            <p className="font-medium">
              <span className="font-semibold">Text me at: </span>
              <a href="tel:+19105551234" className="hover:underline">
                (910) 555-1234
              </a>
            </p>
            <p className="text-sm text-muted-foreground mt-2 italic">
              Text only — no phone calls please!
            </p>
          </div>

          {/* Location & Hours Column */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4">Location & Hours</h3>
            <address className="text-muted-foreground not-italic leading-relaxed mb-4">
              123 Oleander Drive, Suite 4<br />
              Wilmington, NC 28403
            </address>
            <div className="text-muted-foreground space-y-1">
              <p>
                <span className="font-medium text-foreground">Tue – Sat:</span> 10:00am – 6:00pm
              </p>
              <p>
                <span className="font-medium text-foreground">Sun & Mon:</span> Closed
              </p>
            </div>
            <p className="text-sm text-muted-foreground mt-4 italic">
              Parking available in the rear. Enter through the side door.
            </p>
          </div>

          {/* Policies Column */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4">Policies</h3>
            <nav className="space-y-3">
              <Link
                href="/booking-policies"
                className="block text-muted-foreground hover:text-foreground hover:underline transition-colors"
              >
                Booking Policies
              </Link>
              <Link
                href="/privacy-policy"
                className="block text-muted-foreground hover:text-foreground hover:underline transition-colors"
              >
                Privacy Policy
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-4 pb-8">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Velvet Nails. All rights reserved.
        </p>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Designed by <span className="font-medium">Forge Studio</span>
        </p>
      </div>
    </footer>
  )
}
