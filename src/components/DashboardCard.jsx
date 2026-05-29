import React from "react";

export default function DashboardCard({ label, value, icon: Icon, tone }) {
  return (
    <div className="card flex items-center justify-between p-6">
      <div>
        <p className="text-sm font-bold text-slate-500">{label}</p>
        <p className="mt-2 font-display text-4xl font-black">{value}</p>
      </div>
      <span className={`grid h-14 w-14 place-items-center rounded-2xl ${tone}`}>
        <Icon size={25} aria-hidden="true" />
      </span>
    </div>
  );
}
