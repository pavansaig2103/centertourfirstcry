import React from "react";
import { Clock, Mail, MapPin, Phone, Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-coral text-white">
              <Sprout size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-black">TinySteps Centre</p>
              <p className="text-sm text-slate-500">Preschool and daycare tours</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
            A warm, safe, and joyful early learning space where families can explore classrooms, meet our team, and
            choose the right start for their child.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-extrabold">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p className="flex gap-3"><MapPin size={18} className="text-coral" /> 24 Sunshine Lane, Bengaluru</p>
            <p className="flex gap-3"><Phone size={18} className="text-coral" /> +91 98765 43210</p>
            <p className="flex gap-3"><Mail size={18} className="text-coral" /> hello@tinysteps.example</p>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-extrabold">Centre Hours</h3>
          <div className="mt-4 rounded-3xl bg-cream p-5 text-sm text-slate-600">
            <p className="flex gap-3"><Clock size={18} className="text-coral" /> Mon - Fri, 8:30 AM - 6:30 PM</p>
            <p className="mt-3">Saturday tours available by appointment.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        TinySteps Centre Tour Booking Prototype
      </div>
    </footer>
  );
}
