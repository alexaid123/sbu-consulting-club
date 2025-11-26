import Image from "next/image";

export function PresidentMessage() {
  return (
    <section className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          <div className="relative h-80 w-64 flex-shrink-0 overflow-hidden rounded-2xl bg-muted shadow-lg sm:h-96 sm:w-72">
            <Image
              src="/James.jpg"
              alt="James - Club President"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Message from Our President
            </h2>
            <h3 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
              James
            </h3>
            <p className="mt-2 text-muted-foreground">
              President, SBU Consulting Club
            </p>
            <blockquote className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              "Welcome to the SBU Consulting Club! I'm thrilled to lead a
              community of driven individuals who are passionate about making a
              difference. Our club provides unparalleled opportunities to
              develop real-world skills, build lasting connections, and prepare
              for successful careers in consulting and beyond. Whether you're
              just starting your journey or looking to take your skills to the
              next level, there's a place for you here. I look forward to seeing
              you at our next meeting!"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
