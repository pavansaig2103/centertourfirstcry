import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GalleryCard from "../components/GalleryCard.jsx";
import HeroSection from "../components/HeroSection.jsx";
import ProgramCard from "../components/ProgramCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import { galleryItems, programs, testimonials, whyChooseUs } from "../data/siteData.js";

export default function HomePage({ section }) {
  useEffect(() => {
    if (section === "programs") {
      document.getElementById("programs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [section]);

  return (
    <>
      <HeroSection />

      <section className="section-shell py-20">
        <SectionIntro
          eyebrow="Why choose us"
          title="A centre designed around little learners"
          text="TinySteps keeps the parent journey calm and clear, from the first tour to the first confident goodbye."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {whyChooseUs.map(({ title, description, icon: Icon }) => (
            <article key={title} className="card p-7">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-butter/60 text-amber-700">
                <Icon size={25} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="programs" className="bg-white/55 py-20">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Programs"
            title="Learning options for every stage"
            text="Choose a gentle early-years pathway or a full-day daycare rhythm that fits your family."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionIntro
            eyebrow="Gallery"
            title="A peek inside our day"
            text="Bright corners, creative tables, outdoor play, and celebrations that make children feel they belong."
          />
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-extrabold text-coral shadow-card transition hover:-translate-y-0.5"
          >
            View Gallery <ArrowRight size={18} />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <GalleryCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-20">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Parent stories"
            title="Trusted by families"
            text="Warm feedback from parents who visited, enrolled, and watched their children settle beautifully."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function SectionIntro({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-coral">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>
    </div>
  );
}
