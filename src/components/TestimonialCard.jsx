import React from "react";
import { Quote } from "lucide-react";

export default function TestimonialCard({ name, child, quote }) {
  return (
    <article className="card p-6">
      <Quote className="text-peach" size={30} aria-hidden="true" />
      <p className="mt-4 leading-7 text-slate-600">“{quote}”</p>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="font-bold">{name}</p>
        <p className="text-sm text-slate-500">{child}</p>
      </div>
    </article>
  );
}
