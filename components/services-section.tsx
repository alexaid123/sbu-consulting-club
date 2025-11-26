import { Briefcase, Trophy, BookOpen, Users } from "lucide-react"

const services = [
  {
    title: "Pro Bono Consulting Projects",
    description:
      "Our pro bono consulting projects give members the chance to work with real clients and solve real-world problems. From small local businesses to student organizations, these projects let you apply consulting frameworks, analyze data, and deliver actionable recommendations. Members gain hands-on experience, build their portfolios, and make a tangible impact while learning how consulting works in practice.",
    icon: Briefcase,
  },
  {
    title: "Case Competitions",
    description:
      "We host and participate in a variety of case competitions, allowing members to test their skills against some of the brightest students from other universities. Competitions range from local and regional events to international challenges, allowing members to collaborate, think strategically, and present solutions under pressure.",
    icon: Trophy,
  },
  {
    title: "Workshops",
    description:
      "Our workshops and trainings are designed to build the core skills every aspiring consultant needs, from problem-solving and analytics to communication and Excel proficiency. Members learn frameworks, practice case studies, and receive guidance from experienced peers and professionals. These sessions prepare students for competitions, client projects, and future careers in consulting and beyond.",
    icon: BookOpen,
  },
  {
    title: "Speaker Events",
    description:
      "We bring in industry professionals and alumni to share their experiences and insights through speaker events and networking sessions. These events give members the chance to ask questions, learn about different consulting paths, and make valuable connections in the field. Networking with experts helps students explore career opportunities and gain mentorship from those who have successfully navigated the consulting world.",
    icon: Users,
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">What We Do</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Building Future Consultants
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
