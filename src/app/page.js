
import Link from "next/link";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";

const services = [
  {
    number: "01",
    title: "Residential Interiors",
    description:
      "Thoughtfully designed homes that balance comfort, personality and timeless aesthetics.",
  },
  {
    number: "02",
    title: "Modular Kitchens",
    description:
      "Functional, elegant kitchen spaces designed around your everyday lifestyle.",
  },
  {
    number: "03",
    title: "Space Planning",
    description:
      "Smart layouts that make every corner feel purposeful, open and beautifully connected.",
  },
  {
    number: "04",
    title: "Renovation & Styling",
    description:
      "Reimagine existing spaces with refined materials, finishes and carefully chosen details.",
  },
];

const projects = [
  {
    title: "The Quiet Residence",
    category: "Residential · Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-7",
  },
  {
    title: "The Modern Retreat",
    category: "Living Space · Contemporary",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-5",
  },
  {
    title: "Warm Minimalism",
    category: "Residential · Modern",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-5",
  },
  {
    title: "Natural Living",
    category: "Interior Styling · Premium",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-7",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-[680px] bg-forest">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
            alt="Elegant contemporary interior"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/80 to-forest/20" />
        </div>

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-24 md:px-8">
          <div className="max-w-3xl">
            <p className="mb-8 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Thoughtful Interiors · Timeless Living
            </p>

            <h1 className="text-5xl leading-[1.02] text-surface md:text-7xl lg:text-8xl">
              Spaces that
              <span className="block font-normal italic text-gold">
                feel like you.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-surface/80 md:text-xl">
              We design meaningful spaces that bring together
              thoughtful details, natural materials and everyday comfort.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects" variant="gold">
                Explore Our Work ↗
              </Button>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-surface/60 px-7 py-3.5 font-heading text-sm font-bold text-surface transition hover:bg-surface hover:text-forest"
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden font-heading text-xs uppercase tracking-[0.2em] text-surface/70 md:block">
          Design with intention — Live with meaning
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 font-heading text-xs font-bold uppercase tracking-[0.25em] text-burgundy">
              A little about us
            </p>

            <h2 className="max-w-xl">
              Good design is not just seen. It is experienced.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-relaxed">
              We believe every space has a story waiting to unfold.
              Our approach combines thoughtful planning, refined
              aesthetics and a deep understanding of how people live.
            </p>

            <p className="mt-5 leading-relaxed">
              From the first concept to the final detail, we create
              interiors that feel personal, functional and enduring.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 border-b border-forest pb-2 font-heading text-sm font-bold text-forest transition hover:gap-5 hover:text-burgundy"
            >
              Discover Our Studio <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-surface px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we do"
            title="Designing spaces around the way you live."
            description="From complete home interiors to carefully considered details, we bring ideas and spaces together."
          />

          <div className="mt-16 grid gap-0 border-t border-line md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.number}
                className="group border-b border-line py-9 md:px-8 md:py-12 first:md:pl-0 odd:md:border-r even:md:pr-0"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="font-heading text-sm text-burgundy">
                    {service.number}
                  </span>
                  <span className="text-2xl text-muted transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-burgundy">
                    ↗
                  </span>
                </div>

                <h3 className="mt-8 font-heading text-2xl font-bold text-ink">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-md leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Button href="/services">Explore All Services ↗</Button>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="Spaces made to be lived in."
              description="A glimpse into our approach to creating thoughtful and distinctive interiors."
            />

            <div className="shrink-0">
              <Button href="/projects" variant="secondary">
                View All Projects ↗
              </Button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-12">
            {projects.map((project) => (
              <Link
                href="/projects"
                key={project.title}
                className={`group ${project.className}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-line">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/15" />
                  <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink opacity-0 transition duration-300 group-hover:opacity-100">
                    ↗
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <h3 className="font-heading text-xl font-bold">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm">{project.category}</p>
                  </div>
                  <span className="pt-1 text-xl text-burgundy">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-forest px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-6 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Your space, your story
          </p>

          <h2 className="text-4xl leading-tight text-surface md:text-6xl">
            Have a space in mind?
            <span className="mt-2 block font-normal italic text-gold">
              Let's create something meaningful.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-surface/75">
            Tell us about your ideas, your needs and the space you
            envision. We'd love to hear from you.
          </p>

          <div className="mt-10">
            <Button href="/contact" variant="gold">
              Start Your Project ↗
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
