import React from "react";
import GalleryCard from "../components/GalleryCard.jsx";
import { galleryItems } from "../data/siteData.js";
import heroImage from "../assets/preschool-hero.png";

export default function GalleryPage() {
  return (
    <section className="section-shell py-12 sm:py-16">
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-coral">Gallery</p>
            <h1 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">
              Spaces made for wonder, care, and confident little steps.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Browse a soft preview of the classroom activities, art tables, outdoor play, and celebrations families see
              during a centre visit.
            </p>
          </div>
          <div
            className="min-h-[320px] bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
            aria-label="Warm preschool classroom preview"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {galleryItems.map((item) => (
          <GalleryCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
