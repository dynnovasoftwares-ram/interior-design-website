
import Link from "next/link";
import Button from "../../components/common/Button";
import SectionHeading from "../../components/common/SectionHeading";

const principles = [
  {
    number: "01",
    title: "Purposeful Design",
    description:
      "Every design decision begins with how a space should function and feel in everyday life.",
  },
  {
    number: "02",
    title: "Timeless Aesthetics",
    description:
      "We look beyond passing trends to create interiors that remain beautiful over time.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    description:
      "From materials to lighting, we believe thoughtful details make a meaningful difference.",
  },
  {
    number: "04",
    title: "Personal Connection",
    description:
      "Every project reflects the people who live in it, their preferences and their stories.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your lifestyle, requirements, preferences, budget and vision.",
  },
  {
    number: "02",
    title: "Conceptualise",
    description:
      "We develop design concepts, layouts, material palettes and visual direction.",
  },
  {
    number: "03",
    title: "Design & Develop",
    description:
      "We refine the details and prepare the design specifications for execution.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We coordinate the final stages and work towards bringing your space to life.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* PAGE HERO */}
      <section className="bg-forest px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
            About Our Studio
          </p>

          <h1 className="max-w-5xl text-surface">
            We believe every space deserves a
            <span className="block font-normal italic text-gold">
              thoughtful story.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-surface/75">
              Creating meaningful interiors through considered design,
              natural materials and a deep understanding of the way people live.
            </p>

            <span className="font-heading text-xs uppercase tracking-[0.2em] text-surface/60">
              Design · Detail · Living
            </span>
          </div>
        </div>
      </section>

      {/* STUDIO STORY */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Warm and thoughtfully designed living room"
              className="aspect-[4/5] w-full object-cover"
            />

            <div className="absolute -bottom-6 -right-3 max-w-[220px] bg-gold p-6 md:-right-6">
              <p className="font-heading text-xl font-bold text-ink">
                Design with intention.
              </p>
              <p className="mt-2 text-sm text-ink/75">
                Create spaces with meaning.
              </p>
            </div>
          </div>

          <div className="md:pl-8">
            <p className="mb-5 font-heading text-xs font-bold uppercase tracking-[0.25em] text-burgundy">
              Our Story
            </p>

            <h2>
              More than interiors. A reflection of the people within.
            </h2>

            <div className="mt-8 space-y-5">
              <p className="text-lg leading-relaxed">
                We see interior design as the art of bringing together
                people, spaces and everyday experiences.
              </p>

              <p className="leading-relaxed">
                Our design approach is rooted in understanding how people
                use their spaces. We consider the flow of movement, natural
                light, textures, materials and the small details that make
                a house feel like home.
              </p>

              <p className="leading-relaxed">
                Whether it is a contemporary apartment, a family home or
                a thoughtfully renovated space, our goal is to create
                environments that feel balanced, personal and enduring.
              </p>
            </div>

            <div className="mt-9">
              <Button href="/projects">Explore Our Work ↗</Button>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN PHILOSOPHY */}
      <section className="bg-surface px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our philosophy"
            title="The thinking behind every space."
            description="We believe great interiors are created by balancing aesthetics, function and the individual needs of the people who use them."
          />

          <div className="mt-16 grid gap-0 border-t border-line sm:grid-cols-2">
            {principles.map((item) => (
              <article
                key={item.number}
                className="border-b border-line py-10 sm:px-8 sm:py-12 odd:sm:border-r even:sm:pr-0"
              >
                <span className="font-heading text-sm font-bold text-burgundy">
                  {item.number}
                </span>

                <h3 className="mt-6 text-2xl">{item.title}</h3>

                <p className="mt-4 max-w-md leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL BREAK */}
      <section className="relative h-[400px] overflow-hidden md:h-[540px]">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
          alt="Natural materials and elegant interior architecture"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center bg-forest/45 px-5">
          <p className="max-w-4xl text-center font-heading text-3xl font-bold leading-tight text-surface md:text-5xl">
            "The beauty of a space lies in how naturally it becomes part of your life."
          </p>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How we work"
            title="From your first idea to a space you love."
            description="A collaborative process that keeps your vision, requirements and experience at the centre of every decision."
          />

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article
                key={item.number}
                className="border-t-2 border-forest pt-7"
              >
                <span className="font-heading text-sm font-bold text-burgundy">
                  STEP {item.number}
                </span>

                <h3 className="mt-6 text-2xl">{item.title}</h3>

                <p className="mt-4 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-forest px-5 py-24 text-center md:px-8 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Let's create together
          </p>

          <h2 className="text-surface">
            Ready to rethink your space?
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-lg text-surface/75">
            Tell us what you have in mind. Let's start with a conversation.
          </p>

          <div className="mt-9">
            <Button href="/contact" variant="gold">
              Get in Touch ↗
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
