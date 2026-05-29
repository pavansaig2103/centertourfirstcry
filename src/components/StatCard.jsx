import React from "react";

export default function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="card relative z-10 flex items-center gap-4 p-5">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mint/45 text-emerald-700">
        <Icon size={25} aria-hidden="true" />
      </span>
      <div>
        <p className="font-display text-3xl font-black text-ink">{value}</p>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
      </div>
    </div>
  );
}
