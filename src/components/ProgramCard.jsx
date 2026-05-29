import React from "react";

export default function ProgramCard({ title, age, description, icon: Icon, accent }) {
  return (
    <article className="card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className={`grid h-14 w-14 place-items-center rounded-2xl ${accent}`}>
        <Icon size={25} aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-2xl font-black">{title}</h3>
      <p className="mt-1 text-sm font-bold text-coral">{age}</p>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
    </article>
  );
}
