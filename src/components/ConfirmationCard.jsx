import React from "react";
import { CalendarDays, CheckCircle2, Clock, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

export default function ConfirmationCard({ booking, onReset }) {
  return (
    <section className="card mx-auto max-w-3xl p-6 text-center sm:p-10">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint/60 text-emerald-700">
        <CheckCircle2 size={42} aria-hidden="true" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-black">Your Centre Tour is Booked!</h1>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
        Thank you, {booking.parentName}. Our admission team will contact you soon to confirm the details and answer any
        questions before your visit.
      </p>

      <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
        <div className="rounded-3xl bg-cream p-5">
          <CalendarDays className="text-coral" size={24} aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-slate-500">Visit Date</p>
          <p className="font-display text-xl font-black">{booking.visitDate}</p>
        </div>
        <div className="rounded-3xl bg-cream p-5">
          <Clock className="text-coral" size={24} aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-slate-500">Time Slot</p>
          <p className="font-display text-xl font-black">{booking.timeSlot}</p>
        </div>
        <div className="rounded-3xl bg-cream p-5">
          <UserRound className="text-coral" size={24} aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-slate-500">Child</p>
          <p className="font-display text-xl font-black">{booking.childName}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full bg-coral px-7 py-4 font-extrabold text-white shadow-card transition hover:bg-[#e96d59]"
        >
          Book Another Tour
        </button>
        <Link
          to="/"
          className="rounded-full bg-white px-7 py-4 font-extrabold text-ink shadow-card transition hover:text-coral"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
