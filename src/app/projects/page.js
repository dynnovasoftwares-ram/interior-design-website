
"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "../../components/common/Button";
import SectionHeading from "../../components/common/SectionHeading";

const categories = [
  "All",
  "Residential",
  "Living Spaces",
  "Kitchen",
  "Bedroom",
];

const projects = [
  {
    id: 1,
    title: "The Quiet Residence",
    category: "Residential",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "The Modern Retreat",
    category: "Living Spaces",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    size: "normal",
  },
  {
    id: 3,
    title: "Warm Minimalism",
    category: "Bedroom",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
    size: "normal",
  },
  {
    id: 4,
    title: "Natural Living",
    category: "Residential",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    size: "large",
  },
  {
    id: 5,
    title: "The Culinary Corner",
    category: "Kitchen",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    size: "normal",
  },
  {
    id: 6,
    title: "The Art of Living",
    category: "Living Spaces",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    size: "normal",
  },
  {
    id: 7,
    title: "A Personal Sanctuary",
    category: "Bedroom",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1200&q=85",
    size: "normal",
  },
  {
    id: 8,
    title: "Contemporary Kitchen",
    category: "Kitchen",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    size: "large",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main>
      {/* HERO */}
      <section className="bg-forest px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Our Portfolio
          </p>

          <h1 className="max-w-5xl text-surface">
            Spaces designed with purpose.
            <span className="block font-normal italic text-gold">
              Stories made to last.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-relaxed text-surface/75">
              Explore a collection of interior design concepts
              showcasing our approach to materials, textures,
              thoughtful layouts and timeless aesthetics.
            </p>

            <span className="font-heading text-xs uppercase tracking-[0.2em] text-surface/60">
              A Collection of Spaces
            </span>
          </div>
        </div>
      </section>

      {/* PORTFOLIO INTRO */}
      <section className="bg-bg px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Every project begins with a different story."
          />

          <p className="max-w-xl leading-relaxed md:justify-self-end">
            From intimate personal spaces to complete home interiors,
            discover different design directions and creative possibilities.
            Every detail is considered, every space has a purpose.
          </p>
        </div>
      </section>

      {/* PROJECT FILTERS AND GALLERY */}
      <section className="bg-surface px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto max-w-7xl">

          {/* FILTER BUTTONS */}
          <div className="flex flex-wrap gap-3 border-b border-line pb-8">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-2.5 font-heading text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-forest bg-forest text-surface"
                      : "border-line bg-transparent text-ink hover:border-forest hover:bg-bg"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* PROJECT COUNT */}
          <div className="flex items-center justify-between py-8">
            <p className="font-heading text-sm text-muted">
              Showing {filteredProjects.length} projects
            </p>

            <p className="font-heading text-xs uppercase tracking-[0.15em] text-muted">
              {activeCategory}
            </p>
          </div>

          {/* PROJECT GRID */}
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group"
              >
                <div className="relative overflow-hidden bg-bg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                      project.size === "large"
                        ? "aspect-[5/4]"
                        : "aspect-[5/4]"
                    }`}
                  />

                  <div className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/15" />

                  <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-surface text-xl text-ink opacity-0 transition duration-300 group-hover:opacity-100">
                    ↗
                  </span>

                  <span className="absolute bottom-5 left-5 bg-surface/95 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-forest">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-ink transition group-hover:text-burgundy">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm">
                      {project.location}
                    </p>
                  </div>

                  <span className="pt-1 text-xl text-burgundy">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
              <h3>No projects found</h3>
              <p className="mt-3">
                Try selecting another category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-forest px-5 py-24 text-center md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Your project could be next
          </p>

          <h2 className="text-4xl text-surface md:text-6xl">
            Let's create something extraordinary.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-lg text-surface/75">
            Have an idea for your home or workspace?
            We'd love to hear about it.
          </p>

          <div className="mt-10">
            <Button href="/contact" variant="gold">
              Discuss Your Project ↗
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
