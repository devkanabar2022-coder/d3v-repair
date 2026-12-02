
"use client";

import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  const services = [
    {
      icon: "📱",
      title: "Phone Repairs",
      description:
        "Screen replacements, battery repairs, charging issues and more.",
    },
    {
      icon: "💻",
      title: "Laptop Repairs",
      description:
        "Hardware repairs, software problems, upgrades and diagnostics.",
    },
    {
      icon: "📲",
      title: "Tablet Repairs",
      description:
        "Tablet screens, batteries, charging ports and general repairs.",
    },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#05091b] text-white">

      {/* NAVIGATION */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-2xl font-extrabold">
          D3V <span className="text-blue-500">REPAIR</span>
        </a>

        <a
          href="#contact"
          className="rounded-full bg-blue-600 px-7 py-3 font-bold hover:bg-blue-500"
        >
          Contact Us
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2">

        <div>
          <p className="mb-6 font-bold tracking-widest text-blue-400">
            YOUR DEVICE. OUR EXPERTISE.
          </p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            WE FIX IT.
            <br />
            YOU GET
            <br />
            <span className="text-blue-500">BACK TO IT.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-9 text-slate-300">
            Professional repair support for phones, laptops and tablets.
            Let us help get your technology working again.
          </p>

          <a
            href="#services"
            className="mt-10 inline-block rounded-full bg-blue-600 px-9 py-5 font-bold hover:bg-blue-500"
          >
            Explore Our Services →
          </a>
        </div>

        <div className="rounded-3xl border border-blue-800 bg-gradient-to-br from-blue-950 to-slate-900 p-14 text-center shadow-2xl">
          <div className="text-8xl">🛠️</div>

          <h2 className="mt-8 text-4xl font-extrabold">
            D3V REPAIR
          </h2>

          <p className="mt-5 text-xl text-slate-300">
            Phones. Laptops. Tablets.
          </p>

          <p className="mt-10 font-bold tracking-widest text-blue-400">
            REPAIR. RESTORE. RECONNECT.
          </p>
        </div>

      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-[#0d1733] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold tracking-widest text-blue-400">
              WHAT WE DO
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Our Repair Services
            </h2>

            <p className="mt-5 text-slate-300">
              Reliable support to keep your devices working.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">

            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-blue-900 bg-[#101d3c] p-9 transition hover:-translate-y-2 hover:border-blue-500"
              >
                <div className="text-5xl">{service.icon}</div>

                <h3 className="mt-7 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-8 inline-block font-bold text-blue-400 hover:text-blue-300"
                >
                  Enquire Now →
                </a>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="mx-auto max-w-3xl text-center">

          <p className="font-bold tracking-widest text-blue-400">
            WHY CHOOSE US
          </p>

          <h2 className="mt-5 text-4xl font-extrabold">
            Technology Repairs Made Simple
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-300">
            At D3V Repair, we understand how important your devices are
            to everyday life. Our aim is to provide dependable repair
            support, clear communication and a straightforward
            enquiry process.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">

            <div className="rounded-xl bg-[#101d3c] p-6">
              <div className="text-3xl">⚡</div>
              <h3 className="mt-3 font-bold">Reliable Service</h3>
            </div>

            <div className="rounded-xl bg-[#101d3c] p-6">
              <div className="text-3xl">🔧</div>
              <h3 className="mt-3 font-bold">Repair Support</h3>
            </div>

            <div className="rounded-xl bg-[#101d3c] p-6">
              <div className="text-3xl">🤝</div>
              <h3 className="mt-3 font-bold">Customer Care</h3>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-[#0d1733] px-6 py-24"
      >

        <div className="mx-auto max-w-4xl text-center">

          <p className="font-bold tracking-widest text-blue-400">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 text-4xl font-extrabold md:text-5xl">
            Book a Repair Enquiry
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            Tell us about your device and the problem.
          </p>

          <div className="mt-14 rounded-3xl border border-blue-900 bg-[#101d3c] p-8 text-left md:p-12">

            {submitted ? (

              <div className="rounded-2xl border border-green-500 bg-green-950 p-10 text-center">

                <h3 className="text-3xl font-bold">
                  Thank you!
                </h3>

                <p className="mt-5 text-slate-200">
                  Your details have been entered. This demo form
                  does not send enquiries yet.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-full bg-blue-600 px-8 py-4 font-bold hover:bg-blue-500"
                >
                  Submit Another Enquiry
                </button>

              </div>

            ) : (

              <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                  <label className="mb-2 block font-semibold">
                    Your Name
                  </label>

                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-700 bg-[#080f26] px-5 py-4 text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-700 bg-[#080f26] px-5 py-4 text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold">
                    Device Type
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-700 bg-[#080f26] px-5 py-4 text-white outline-none focus:border-blue-500"
                  >
                    <option value="" disabled>
                      Select your device
                    </option>
                    <option>Mobile Phone</option>
                    <option>Laptop</option>
                    <option>Tablet</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block font-semibold">
                    Describe the Problem
                  </label>

                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us what is wrong with your device..."
                    className="w-full rounded-xl border border-slate-700 bg-[#080f26] px-5 py-4 text-white outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-blue-600 px-8 py-5 font-bold hover:bg-blue-500"
                >
                  Submit Repair Enquiry →
                </button>

              </form>

            )}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-blue-900 px-6 py-12 text-center">

        <h2 className="text-2xl font-extrabold">
          D3V <span className="text-blue-500">REPAIR</span>
        </h2>

        <p className="mt-5 text-slate-400">
          Repair. Restore. Reconnect.
        </p>

        <p className="mt-8 text-sm text-slate-500">
          © 2026 D3V Repair. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
