import React from "react";
import { ArrowRight, CalendarDays, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "./StatCard.jsx";
import { stats } from "../data/siteData.js";
import heroImage from "../assets/preschool-hero.png";

export default function HeroSection() {
  return (
    <section className="section-shell pt-8 sm:pt-12">
      <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-95"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/20" aria-hidden="true" />
        <div className="relative grid min-h-[640px] items-center px-5 py-12 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-butter/80 px-4 py-2 text-sm font-bold text-amber-800">
              <CalendarDays size={17} aria-hidden="true" />
              Centre tours open this week
            </span>
            <h1 className="mt-6 font-display text-5xl font-black leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
              Give Your Child the Best Start
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Explore a nurturing preschool and daycare where playful learning, safe spaces, and caring educators help
              children feel at home from day one.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/book-tour"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-4 text-base font-extrabold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#e96d59]"
              >
                Book a Centre Tour
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-extrabold text-ink shadow-card transition hover:-translate-y-0.5 hover:text-coral"
              >
                <PlayCircle size={19} aria-hidden="true" />
                View Programs
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="-mt-16 grid gap-4 px-4 sm:grid-cols-3 lg:px-12">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
