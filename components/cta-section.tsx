import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Ready to Join Us?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
          Take the first step towards building your consulting career. Join our community and unlock your potential.
        </p>
        <Button asChild size="lg" variant="secondary" className="group mt-8 font-semibold">
          <Link href="/events">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
