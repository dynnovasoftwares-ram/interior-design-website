
"use client";

import { useState } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "917750836333"; // Replace with actual WhatsApp number

const projectTypes = [
  "Full Home Interior",
  "Living Room",
  "Bedroom",
  "Modular Kitchen",
  "Renovation",
  "Commercial Interior",
  "Other",
];

const budgets = [
  "Below ₹3 Lakhs",
  "₹3 Lakhs – ₹5 Lakhs",
  "₹5 Lakhs – ₹10 Lakhs",
  "₹10 Lakhs – ₹20 Lakhs",
  "Above ₹20 Lakhs",
  "Not Decided Yet",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (WHATSAPP_NUMBER === "910000000000") {
      setError(
        "Please configure the studio's WhatsApp number before submitting enquiries."
      );
      return;
    }

    const message = `
Hello! I would like to enquire about an interior design project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Project Type: ${formData.projectType}
Estimated Budget: ${formData.budget}

Project Details:
${formData.message}
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      {/* HERO */}
      <section className="bg-forest px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Get in Touch
          </p>

          <h1 className="max-w-5xl text-surface">
            Every beautiful space
            <span className="block font-normal italic text-gold">
              begins with a conversation.
            </span>
          </h1>

          <p className="mt-9 max-w-2xl text-lg leading-relaxed text-surface/75">
            Have a home, a space or an idea in mind?
            Tell us what you're envisioning. We'd love to hear about
            your project and explore what's possible.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT SIDE */}
          <div>
            <p className="mb-5 font-heading text-xs font-bold uppercase tracking-[0.25em] text-burgundy">
              Let's connect
            </p>

            <h2 className="max-w-lg">
              Tell us a little about what you have in mind.
            </h2>

            <p className="mt-7 max-w-md leading-relaxed">
              Whether you're planning a complete home interior,
              refreshing a single room or exploring design ideas,
              we're here to help you take the first step.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-12 space-y-8">
              <div className="border-t border-line pt-6">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-burgundy">
                  Email
                </p>

                <a
                  href="mailto:hello@example.com"
                  className="mt-3 inline-block text-lg font-medium text-ink transition hover:text-burgundy"
                >
                  hello@example.com
                </a>
              </div>

              <div className="border-t border-line pt-6">
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-burgundy">
                        Phone / WhatsApp
                    </p>

                    <a
                        href="tel:+917750836333"
                        className="mt-3 block text-lg font-medium text-ink transition hover:text-burgundy"
                    >
                        +91 77508 36333
                    </a>

                    <a
                        href="https://wa.me/917750836333"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-heading text-sm font-semibold text-forest transition hover:text-burgundy"
                    >
                        Chat with us on WhatsApp ↗
                    </a>
                    </div>

              <div className="border-t border-line pt-6">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-burgundy">
                  Studio Location
                </p>

                <p className="mt-3 max-w-sm text-lg text-ink">
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </div>

            {/* WHATSAPP CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 font-heading text-sm font-bold text-surface transition hover:-translate-y-1 hover:bg-burgundy"
            >
              <span>Chat on WhatsApp</span>
              <span>↗</span>
            </a>
          </div>

          {/* RIGHT SIDE - ENQUIRY FORM */}
          <div className="bg-surface p-6 md:p-10 lg:p-12">
            <div className="mb-10">
              <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-burgundy">
                Project Enquiry
              </p>

              <h2 className="text-3xl md:text-4xl">
                Let's discuss your project.
              </h2>

              <p className="mt-4 text-sm">
                Fill in the details below and we'll connect with you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-heading text-sm font-bold text-ink"
                >
                  Your Name *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                />
              </div>

              {/* EMAIL + PHONE */}
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-heading text-sm font-bold text-ink"
                  >
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block font-heading text-sm font-bold text-ink"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                  />
                </div>
              </div>

              {/* PROJECT TYPE */}
              <div>
                <label
                  htmlFor="projectType"
                  className="mb-2 block font-heading text-sm font-bold text-ink"
                >
                  Type of Project *
                </label>

                <select
                  id="projectType"
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                >
                  <option value="">Select project type</option>

                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUDGET */}
              <div>
                <label
                  htmlFor="budget"
                  className="mb-2 block font-heading text-sm font-bold text-ink"
                >
                  Estimated Budget
                </label>

                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                >
                  <option value="">Select your estimated budget</option>

                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-heading text-sm font-bold text-ink"
                >
                  Tell Us About Your Project *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your ideas, requirements, property size or anything else we should know..."
                  className="w-full border border-line bg-bg px-4 py-4 text-sm outline-none transition focus:border-burgundy"
                />
              </div>

              {/* ERROR */}
              {error && (
                <p role="alert" className="text-sm text-burgundy">
                  {error}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-forest px-7 py-5 font-heading text-sm font-bold text-surface transition hover:-translate-y-1 hover:bg-burgundy"
              >
                Send Project Enquiry <span>↗</span>
              </button>

              <p className="text-center text-xs leading-relaxed text-muted">
                Your enquiry will open in WhatsApp for you to review and send.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* VISUAL SECTION */}
      <section className="relative h-[380px] overflow-hidden md:h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
          alt="Beautifully designed contemporary interior"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center bg-forest/45 px-5">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Thoughtful by Design
            </p>

            <h2 className="mt-5 text-4xl text-surface md:text-6xl">
              Let's make room for better living.
            </h2>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-surface px-5 py-20 text-center md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2>Still exploring ideas?</h2>

          <p className="mt-5 leading-relaxed">
            Take a look at our design approach and completed concepts
            before starting your project.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-forest px-7 py-4 font-heading text-sm font-bold text-surface transition hover:bg-burgundy"
            >
              Explore Projects ↗
            </Link>

            <Link
              href="/services"
              className="rounded-full border border-ink px-7 py-4 font-heading text-sm font-bold text-ink transition hover:bg-ink hover:text-surface"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
