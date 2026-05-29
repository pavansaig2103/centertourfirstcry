import React from "react";

const statusStyles = {
  Confirmed: "bg-mint/55 text-emerald-800",
  Pending: "bg-butter/70 text-amber-800",
  Completed: "bg-sky/55 text-sky-900"
};

export default function BookingTable({ bookings }) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-100 p-6">
        <h2 className="font-display text-2xl font-black">Recent Tour Inquiries</h2>
        <p className="mt-1 text-sm text-slate-500">Sample parent requests for admin preview.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-cream text-xs uppercase tracking-[0.12em] text-slate-500">
            <tr>
              <th className="px-6 py-4">Booking ID</th>
              <th className="px-6 py-4">Parent</th>
              <th className="px-6 py-4">Child</th>
              <th className="px-6 py-4">Visit</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bookings.map((booking) => (
              <tr key={booking.id} className="bg-white">
                <td className="px-6 py-4 font-bold">{booking.id}</td>
                <td className="px-6 py-4">{booking.parent}</td>
                <td className="px-6 py-4">{booking.child}, {booking.age} yrs</td>
                <td className="px-6 py-4">{booking.date} at {booking.time}</td>
                <td className="px-6 py-4">{booking.phone}</td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${statusStyles[booking.status]}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
