import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">Events</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Stay connected with our upcoming events, workshops, and networking opportunities.
            </p>
          </div>
        </section>

        {/* Schedule Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Weekly Meetings</h2>
                <h3 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Join Our Regular Sessions
                </h3>
                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Every Monday</p>
                      <p className="text-muted-foreground">Weekly meetings during the semester</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">1:00 PM</p>
                      <p className="text-muted-foreground">Duration: approximately 1 hour</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Stony Brook University</p>
                      <p className="text-muted-foreground">Location announced via email</p>
                    </div>
                  </div>
                </div>
                <div className="mt-10">
                  <Button asChild size="lg" className="group font-semibold">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSd42XFaQDGNeq_N3_lQblWiU_swyA0D_rMfdvY8X3VXtsHffw/viewform"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Join Us
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative h-80 overflow-hidden rounded-2xl bg-muted shadow-lg sm:h-96 lg:h-[28rem]">
                <Image
                  src="/professional-college-students-meeting-in-conferenc.jpg"
                  alt="SBU Consulting Club Meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Events Gallery */}
        <section className="bg-secondary/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Past Events</h2>
              <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Highlights from Our Community
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Case competition team presenting",
                "Workshop with industry professional",
                "Networking event with alumni",
                "Team collaboration on project",
                "Speaker event with consultant",
                "Group photo of club members",
              ].map((event, index) => (
                <div
                  key={index}
                  className="group relative h-64 overflow-hidden rounded-xl bg-muted shadow-md transition-transform hover:scale-[1.02]"
                >
                  <Image
                    src={`/.jpg?height=256&width=384&query=${encodeURIComponent(event)}`}
                    alt={event}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
                    {event.charAt(0).toUpperCase() + event.slice(1)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Don't Miss Out</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Fill out our interest form to receive updates about upcoming events and opportunities.
            </p>
            <Button asChild size="lg" className="group mt-8 font-semibold">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSd42XFaQDGNeq_N3_lQblWiU_swyA0D_rMfdvY8X3VXtsHffw/viewform"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign Up Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
