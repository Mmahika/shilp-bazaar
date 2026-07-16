"use client";

import { useEffect, useState } from "react";

function Card({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
      <h2 className="text-2xl font-bold text-orange-700 mb-3">{title}</h2>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

export default function Home() {
  const [mode, setMode] = useState("customer");
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    const visited = localStorage.getItem("visited");

    if (!visited) {
      setPopup(true);
      localStorage.setItem("visited", "true");
    }
  }, []);

  return (
    <main className="min-h-screen bg-orange-50">

      {popup && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-8 w-[380px] text-center">

            <h1 className="text-3xl font-bold text-orange-700">
              Welcome
            </h1>

            <p className="mt-4">
              Choose your language
            </p>

            <div className="flex gap-3 justify-center mt-5">

              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
                English
              </button>

              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
                हिन्दी
              </button>

              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
                मारवाड़ी
              </button>

            </div>

            <button
              onClick={() => setPopup(false)}
              className="mt-6 bg-black text-white px-5 py-2 rounded-lg"
            >
              Continue
            </button>

          </div>
        </div>
      )}

      <section className="text-center py-20">

        <h1 className="text-6xl font-bold text-orange-700">
          Shilp Bazaar
        </h1>

        <p className="mt-5 text-xl text-gray-700">
          Connecting Rajasthan's Lac Bangle Artisans with the World
        </p>

      </section>

      <div className="flex justify-center gap-5 mb-10">

        <button
          onClick={() => setMode("customer")}
          className={`px-6 py-3 rounded-xl ${
            mode === "customer"
              ? "bg-orange-600 text-white"
              : "bg-white"
          }`}
        >
          Customer Mode
        </button>

        <button
          onClick={() => setMode("artisan")}
          className={`px-6 py-3 rounded-xl ${
            mode === "artisan"
              ? "bg-orange-600 text-white"
              : "bg-white"
          }`}
        >
          Artisan Mode
        </button>

      </div>

      {mode === "customer" ? (
        <section className="grid md:grid-cols-2 gap-8 px-10 pb-20">

          <Card
            title="🛍️ Shilp Bazaar"
            text="Buy authentic handmade lac bangles directly from artisans."
          />

          <Card
            title="🎉 Utsav Bookings"
            text="Book artisans for weddings, festivals and college events."
          />

          <Card
            title="🎨 Workshops"
            text="Learn traditional lac bangle making through workshops."
          />

          <Card
            title="🏪 Wholesale"
            text="Bulk ordering for retailers and businesses."
          />

        </section>
      ) : (
        <section className="grid md:grid-cols-2 gap-8 px-10 pb-20">

          <Card
            title="PM Vishwakarma"
            text="Apply for Artisan ID, Toolkit Grant and low-interest loans."
          />

          <Card
            title="SFURTI"
            text="Resources for Common Facility Centres and artisan clusters."
          />

          <Card
            title="AHVY"
            text="Marketing support and handicraft development."
          />

          <Card
            title="Rising Rajasthan"
            text="Training subsidies and MSME incentives."
          />

        </section>
      )}

      <footer className="bg-orange-700 text-white text-center p-6">
        © 2026 Shilp Bazaar • Preserving Rajasthan's Heritage
      </footer>

    </main>
  );
}