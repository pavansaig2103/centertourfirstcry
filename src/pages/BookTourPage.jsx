import React, { useState } from "react";
import { CalendarHeart, Check, MapPin, ShieldCheck } from "lucide-react";
import BookingForm from "../components/BookingForm.jsx";
import ConfirmationCard from "../components/ConfirmationCard.jsx";
import { tourHighlights } from "../data/siteData.js";

export default function BookTourPage() {
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  return (
    <section className="section-shell py-12 sm:py-16">
      {confirmedBooking ? (
        <ConfirmationCard booking={confirmedBooking} onReset={() => setConfirmedBooking(null)} />
      ) : (
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="card overflow-hidden">
            <div className="bg-gradient-to-br from-mint/70 via-butter/70 to-peach/45 p-7 sm:p-9">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-coral shadow-sm">
                <CalendarHeart size={27} aria-hidden="true" />
              </span>
              <h1 className="mt-7 font-display text-4xl font-black leading-tight">Visit TinySteps Centre</h1>
              <p className="mt-4 leading-7 text-slate-700">
                A guided tour is the easiest way to feel the classroom energy, meet our team, and understand the right
                program for your child.
              </p>
            </div>

            <div className="space-y-5 p-7 sm:p-9">
              <div className="rounded-3xl bg-cream p-5">
                <p className="flex items-start gap-3 font-bold">
                  <MapPin className="mt-0.5 shrink-0 text-coral" size={20} aria-hidden="true" />
                  24 Sunshine Lane, near Green Park, Bengaluru
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-black">What your tour includes</h2>
                <div className="mt-4 grid gap-3">
                  {tourHighlights.map((highlight) => (
                    <p key={highlight} className="flex gap-3 text-slate-600">
                      <Check className="mt-0.5 shrink-0 text-emerald-600" size={19} aria-hidden="true" />
                      {highlight}
                    </p>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-mint/70 bg-mint/25 p-5">
                <ShieldCheck className="text-emerald-700" size={25} aria-hidden="true" />
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Tours are kept small and calm so families can ask questions without feeling rushed.
                </p>
              </div>
            </div>
          </aside>

          <BookingForm onConfirm={setConfirmedBooking} />
        </div>
      )}
    </section>
  );
}
