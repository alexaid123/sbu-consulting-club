import Link from "next/link"
import Image from "next/image"
import { Linkedin, Instagram, Mail } from "lucide-react"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Events", href: "/events" },
  { name: "Executive Board", href: "/executive-board" },
]

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/sbu-consulting-club/", icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/sbuconsultingclub/", icon: Instagram },
  { name: "Email", href: "mailto:stony.brook.consulting.club@gmail.com", icon: Mail },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo and Name */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/image.png"
              alt="SBU Consulting Club Logo"
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <div>
              <p className="font-semibold text-foreground">SBU Consulting Club</p>
              <p className="text-sm text-muted-foreground">Stony Brook University</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary p-2 text-primary-foreground transition-colors hover:bg-primary/90"
                aria-label={social.name}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SBU Consulting Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
