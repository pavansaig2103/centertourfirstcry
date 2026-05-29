import React from "react";

export default function GalleryCard({ title, category, icon: Icon, color }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-card">
      <div className={`relative min-h-56 bg-gradient-to-br ${color}`}>
        <div className="absolute inset-5 rounded-[1.5rem] border border-white/60 bg-white/35 backdrop-blur-[2px]" />
        <Icon
          size={78}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-sm transition group-hover:scale-105"
          aria-hidden="true"
        />
      </div>
      <div className="p-5">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral">{category}</p>
        <h3 className="mt-2 font-display text-2xl font-black">{title}</h3>
      </div>
    </article>
  );
}
