import React, { useMemo, useState } from "react";
import { CalendarDays, MessageCircle, UserRound } from "lucide-react";
import { timeSlots } from "../data/siteData.js";

const initialForm = {
  visitDate: "",
  timeSlot: "",
  parentName: "",
  childName: "",
  childAge: "",
  phone: "",
  email: "",
  message: ""
};

export default function BookingForm({ onConfirm }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.visitDate) nextErrors.visitDate = "Please select a visit date.";
    if (!form.timeSlot) nextErrors.timeSlot = "Please choose a time slot.";
    if (!form.parentName.trim()) nextErrors.parentName = "Parent name is required.";
    if (!form.childName.trim()) nextErrors.childName = "Child name is required.";
    if (!form.childAge.trim()) nextErrors.childAge = "Please enter your child's age.";
    if (!/^\+?[0-9\s-]{8,15}$/.test(form.phone.trim())) nextErrors.phone = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onConfirm(form);
      setForm(initialForm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-5 sm:p-7" noValidate>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach/30 text-coral">
          <CalendarDays size={23} aria-hidden="true" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-black">Book a Centre Tour</h1>
          <p className="text-sm text-slate-500">Pick a convenient day and tell us a little about your child.</p>
        </div>
      </div>

      <div className="mt-7 grid gap-5">
        <Field label="Select visit date" error={errors.visitDate}>
          <input
            type="date"
            min={minDate}
            value={form.visitDate}
            onChange={(event) => updateField("visitDate", event.target.value)}
            className="focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3"
            aria-describedby={errors.visitDate ? "visitDate-error" : undefined}
          />
        </Field>

        <div>
          <p className="mb-3 text-sm font-extrabold text-slate-700">Select time slot</p>
          <div className="grid grid-cols-2 gap-3">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => updateField("timeSlot", slot)}
                className={`rounded-2xl border px-4 py-4 text-sm font-extrabold transition hover:-translate-y-0.5 ${
                  form.timeSlot === slot
                    ? "border-coral bg-coral text-white shadow-card"
                    : "border-slate-200 bg-white text-slate-700 hover:border-coral/45"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {errors.timeSlot && <p className="mt-2 text-sm font-semibold text-red-600">{errors.timeSlot}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Parent name" error={errors.parentName}>
            <TextInput
              value={form.parentName}
              onChange={(value) => updateField("parentName", value)}
              placeholder="Your full name"
              icon={UserRound}
            />
          </Field>
          <Field label="Child name" error={errors.childName}>
            <TextInput
              value={form.childName}
              onChange={(value) => updateField("childName", value)}
              placeholder="Child's name"
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Child age" error={errors.childAge}>
            <TextInput value={form.childAge} onChange={(value) => updateField("childAge", value)} placeholder="3.5" />
          </Field>
          <Field label="Phone number" error={errors.phone}>
            <TextInput value={form.phone} onChange={(value) => updateField("phone", value)} placeholder="+91 98765 43210" />
          </Field>
          <Field label="Email" error={errors.email}>
            <TextInput value={form.email} onChange={(value) => updateField("email", value)} placeholder="you@example.com" />
          </Field>
        </div>

        <Field label="Message/notes">
          <div className="relative">
            <MessageCircle className="pointer-events-none absolute left-4 top-4 text-slate-400" size={19} />
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Tell us anything helpful about preferred program, daycare timing, or questions."
              rows={4}
              className="focus-ring w-full resize-none rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4"
            />
          </div>
        </Field>

        <button
          type="submit"
          className="rounded-full bg-coral px-7 py-4 text-base font-extrabold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#e96d59]"
        >
          Confirm Tour Booking
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, children }) {
  const id = label.toLowerCase().replaceAll(" ", "-").replaceAll("/", "");
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-extrabold text-slate-700">{label}</span>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </label>
  );
}

function TextInput({ value, onChange, placeholder, icon: Icon }) {
  return (
    <div className="relative">
      {Icon && <Icon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`focus-ring w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 ${Icon ? "pl-11" : ""}`}
      />
    </div>
  );
}
