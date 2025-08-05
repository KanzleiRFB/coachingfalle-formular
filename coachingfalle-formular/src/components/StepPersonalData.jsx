import React from "react";

export default function StepPersonalData({ formData, setFormData }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Persönliche Angaben</h2>
      <div className="mb-3">
        <label className="block mb-1">Vorname</label>
        <input
          type="text"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">Nachname</label>
        <input
          type="text"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">E-Mail</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1">Telefonnummer</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="border p-2 rounded w-full"
        />
      </div>
    </div>
  );
}
