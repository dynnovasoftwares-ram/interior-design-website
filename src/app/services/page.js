
import Link from "next/link";
import Button from "../../components/common/Button";
import SectionHeading from "../../components/common/SectionHeading";

const services = [
  {
    number: "01",
    title: "Residential Interior Design",
    subtitle: "Spaces that feel like home",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    description:
      "Beautifully considered interiors designed around your lifestyle, personality and everyday needs.",
    features: [
      "Living and dining room design",
      "Bedroom and wardrobe planning",
      "Complete home interior concepts",
      "Material and colour selection",
    ],
  },
  {
    number: "02",
    title: "Modular Kitchen Design",
    subtitle: "Where function meets elegance",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    description:
      "Practical and visually refined kitchens designed to make everyday cooking and living more enjoyable.",
    features: [
      "Kitchen layout planning",
      "Cabinet and storage solutions",
      "Countertop and finish selection",
      "Lighting and utility planning",
    ],
  },
  {
    number: "03",
    title: "Space Planning & Styling",
    subtitle: "Make every corner count",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description:
      "We carefully organise layouts, furniture, lighting and details to make your space feel balanced and functional.",
    features: [
      "Space optimisation",
      "Furniture layouts",
      "Lighting concepts",
      "Decor and styling recommendations",
    ],
  },
  {
    number: "04",
    title: "Renovation & Makeovers",
    subtitle: "A fresh perspective on existing spaces",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description:
      "Transform existing interiors through thoughtful upgrades, contemporary finishes and improved functionality.",
    features: [
      "Interior renovation concepts",
      "Material and finish upgrades",
      "Room transformations",
      "Design coordination",
    ],
  },
  {
    number: "05",
    title: "3D Visualisation",
    subtitle: "See your space before it takes shape",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description:
      "Visualise proposed interiors with detailed design representations before moving ahead with execution.",
    features: [
      "3D interior views",
      "Material and colour previews",
      "Furniture and lighting concepts",
      "Design presentation",
    ],
  },
  {
    number: "06",
    title: "Custom Furniture & Details",
    subtitle: "Designed around your space",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
    description:
      "Thoughtfully selected and customised furniture and design elements that bring character to your interiors.",
    features: [
      "Custom furniture concepts",
      "Storage and shelving ideas",
      "Decorative elements",
      "Finishing and detailing",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us your vision",
    description: "Share your requirements, inspiration and project details.",
  },
  {
    number: "02",
    title: "Explore the concept",
    description: "We develop a design direction suited to your space.",
  },
  {
    number: "03",
    title: "Refine the details",
    description: "Layouts, materials and finishes are thoughtfully developed.",
  },
  {
    number: "04",
    title: "Bring it to life",
    description: "Move forward with a clear design direction and next steps.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest px-5 py-28 md:px-8 md:py-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-surface/10" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-surface/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Our Services
          </p>

          <h1 className="max-w-5xl text-surface">
            Thoughtful design.
            <span className="block font-normal italic text-gold">
              Beautifully realised.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-relaxed text-surface/75">
              From complete home interiors to individual spaces,
              we bring together creative thinking, practical planning
              and attention to detail.
            </p>

            <Link
              href="/contact"
              className="shrink-0 font-heading text-sm font-bold text-gold underline underline-offset-8 transition hover:text-surface"
            >
              Discuss Your Project ↗
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-bg px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-end">
          <SectionHeading
            eyebrow="What we offer"
            title="Every detail begins with understanding your space."
          />

          <p className="max-w-xl leading-relaxed md:justify-self-end">
            No two homes are the same. We approach every project with
            fresh ideas, carefully considered details and a focus on
            creating spaces that work beautifully for the people who
            use them.
          </p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="bg-surface px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-20 md:space-y-28">
            {services.map((service, index) => (
              <article
                key={service.number}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-4">
                    <span className="font-heading text-sm font-bold text-burgundy">
                      {service.number}
                    </span>
                    <span className="h-px w-12 bg-line" />
                    <span className="font-heading text-xs uppercase tracking-[0.15em] text-muted">
                      {service.subtitle}
                    </span>
                  </div>

                  <h2 className="mt-7 text-3xl md:text-4xl">
                    {service.title}
                  </h2>

                  <p className="mt-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-ink"
                      >
                        <span className="mt-0.5 text-burgundy">✳</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="mt-9 inline-flex items-center gap-3 border-b border-forest pb-2 font-heading text-sm font-bold text-forest transition hover:gap-5 hover:text-burgundy"
                  >
                    Enquire About This Service <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our approach"
            title="A considered process from beginning to end."
            description="We keep the experience collaborative and transparent, with every stage guided by your vision and requirements."
          />

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="border-t-2 border-forest pt-7">
                <span className="font-heading text-sm font-bold text-burgundy">
                  STEP {step.number}
                </span>
                <h3 className="mt-6 text-2xl">{step.title}</h3>
                <p className="mt-4 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest px-5 py-24 text-center md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Have a project in mind?
          </p>

          <h2 className="text-4xl text-surface md:text-6xl">
            Let's create a space that feels like yours.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-lg text-surface/75">
            Tell us about your project and let's explore how we can
            bring your ideas to life.
          </p>

          <div className="mt-10">
            <Button href="/contact" variant="gold">
              Start a Conversation ↗
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
