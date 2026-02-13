"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow">

        <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Hubungi Kami
        </h1>

        {submitted ? (
          <p className="text-center text-green-600 font-medium">
            Pesan berhasil dikirim!
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            <input
              type="text"
              placeholder="Nama"
              required
              className="w-full border p-3 rounded-xl"
            />
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full border p-3 rounded-xl"
            />
            <textarea
              placeholder="Pesan"
              required
              rows={4}
              className="w-full border p-3 rounded-xl"
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
            >
              Kirim Pesan
            </button>
          </form>
        )}

      </div>
    </main>
  );
}
