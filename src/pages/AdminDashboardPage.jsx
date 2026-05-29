import React from "react";
import BookingTable from "../components/BookingTable.jsx";
import DashboardCard from "../components/DashboardCard.jsx";
import { dashboardCards, sampleBookings } from "../data/siteData.js";

export default function AdminDashboardPage() {
  return (
    <section className="section-shell py-12 sm:py-16">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-coral">Admin preview</p>
          <h1 className="mt-3 font-display text-4xl font-black sm:text-5xl">Tour Booking Overview</h1>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
            A simple operational view for centre teams to track booked visits and follow-ups.
          </p>
        </div>
      </div>

      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {dashboardCards.map((card) => (
          <DashboardCard key={card.label} {...card} />
        ))}
      </div>

      <div className="mt-8">
        <BookingTable bookings={sampleBookings} />
      </div>
    </section>
  );
}
