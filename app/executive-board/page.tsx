import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Linkedin } from "lucide-react";

const executives = [
  {
    name: "James",
    position: "President",
    description:
      "James leads the SBU Consulting Club with a vision for building the next generation of consultants. With a passion for strategy and problem-solving, he ensures every member has the opportunity to grow and succeed.",
    image: "/James.jpg",
  },
  {
    name: "Sarah",
    position: "Vice President",
    description:
      "Sarah oversees club operations and member development. She brings experience from case competitions and pro bono projects, helping to coordinate workshops and ensure smooth execution of all club activities.",
    image: "professional young woman business attire vice president portrait",
  },
  {
    name: "Michael",
    position: "Director of Events",
    description:
      "Michael manages all club events, from weekly meetings to speaker sessions. His organizational skills and attention to detail ensure every event provides value and memorable experiences for members.",
    image: "young professional man events coordinator portrait",
  },
  {
    name: "Emily",
    position: "Director of Marketing",
    description:
      "Emily leads the club's marketing and outreach efforts. She manages social media presence, designs promotional materials, and works to grow the club's visibility across campus and beyond.",
    image: "professional young woman marketing director portrait",
  },
  {
    name: "David",
    position: "Treasurer",
    description:
      "David manages the club's finances and budget allocation. His analytical skills ensure resources are used effectively to support events, competitions, and member development initiatives.",
    image: "young professional man treasurer finance portrait",
  },
];

export default function ExecutiveBoardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
              Executive Board
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Meet the dedicated team leading the SBU Consulting Club.
            </p>
          </div>
        </section>

        {/* E-Board Members */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-16 sm:space-y-24">
              {executives.map((member, index) => (
                <div
                  key={member.name}
                  className={`flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-16 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative h-80 w-64 flex-shrink-0 overflow-hidden rounded-2xl bg-muted shadow-lg sm:h-96 sm:w-72">
                    <Image
                      src={`${member.image}?height=384&width=288`}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 text-center lg:text-left">
                    <div className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                      {member.position}
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
                      {member.name}
                    </h2>
                    <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                      {member.description}
                    </p>
                    <a
                      href="#"
                      className="mt-6 inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/80"
                      aria-label={`Connect with ${member.name} on LinkedIn`}
                    >
                      <Linkedin className="h-5 w-5" />
                      <span className="text-sm font-medium">
                        Connect on LinkedIn
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section className="bg-secondary/30 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Want to Join the Team?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Leadership positions open each semester. Join the club to get
              involved and make an impact!
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
