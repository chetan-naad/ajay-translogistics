import Link from "next/link"
import { Truck, Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/clients", label: "Our Clients" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    { href: "/services#ftl", label: "Full Truck Load" },
    { href: "/services#round-trip", label: "One-way & Round-trip" },
    { href: "/services#containerized", label: "Containerized Delivery" },
    { href: "/services#b2b", label: "Custom B2B Solutions" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/compliance", label: "Compliance" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company / Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Truck className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-tight text-background">
                  Ajay Translogistics
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-background/60">
                  Beyond Satisfaction
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-background/70">
              19+ years of trusted logistics expertise across India, delivering
              quality and reliability for B2B partners.
            </p>
            <ul className="flex flex-col gap-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+919845067621"
                  className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <span className="block text-xs opacity-50">Harisha K</span>
                    <span>+91 98450 67621</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919845661649"
                  className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <span className="block text-xs opacity-50">Arun Kumar K</span>
                    <span>+91 98456 61649</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ajaytranslogistics@outlook.com"
                  className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>ajaytranslogistics@outlook.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>Bangalore, Karnataka, India</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">
              Legal
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-xs text-background/40">
                Ajay Translogistics Private Limited.
              </p>
              <p className="mt-1 text-[10px] text-background/30">
                CIN: U52219KA2025PTC189613 | GST: 29ABACA8591LIZI
              </p>
            </div>

            <p className="text-xs text-background/40">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
