import React from "react";
import { Menu, Sprout, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Programs", to: "/programs" },
  { label: "Gallery", to: "/gallery" },
  { label: "Book Tour", to: "/book-tour" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white hover:text-coral ${
      isActive ? "bg-white text-coral shadow-sm" : "text-slate-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-cream/90 backdrop-blur-xl">
      <nav className="section-shell flex min-h-20 items-center justify-between gap-6">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-coral text-white shadow-card">
            <Sprout aria-hidden="true" size={25} />
          </span>
          <span>
            <span className="block font-display text-xl font-black leading-5 text-ink">TinySteps</span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">Centre Tours</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-2 rounded-full bg-white/55 p-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white hover:text-coral ${
                isActive ? "bg-white text-coral shadow-sm" : "text-slate-700"
              }`
            }
          >
            Admin
          </NavLink>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-ink shadow-sm lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="section-shell pb-5 lg:hidden">
          <div className="grid gap-2 rounded-3xl bg-white p-3 shadow-card">
            {[...navItems, { label: "Admin", to: "/admin" }].map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
