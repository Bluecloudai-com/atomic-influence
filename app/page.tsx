import Image from "next/image";
import { WaitlistForm } from "./waitlist/waitlist-form";

const POINTS = [
  {
    title: "For creators",
    body: "Get seen for what you really deliver. Your verified audience stats work for you, and campaign invites come to you.",
  },
  {
    title: "For brands",
    body: "No more guessing at follower counts. Pick creators on verified reach and review content before it goes live.",
  },
  {
    title: "One place for the whole deal",
    body: "Terms, content review, tracking links and results sit together, so nothing gets lost in DMs and email.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col lg:flex-row">
      {/* Brand panel */}
      <section className="relative overflow-hidden bg-blue-700 px-6 py-12 text-white sm:px-12 lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:px-16 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-sky-400/25 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-xl">
          <div className="flex items-center gap-3">
            <Image
              src="/Atomic_Influence_app_icon_1024.webp"
              alt=""
              width={56}
              height={56}
              priority
              className="h-14 w-14 rounded-2xl shadow-lg ring-1 ring-white/20"
            />
            <span className="text-lg font-semibold tracking-wide">ATOMIC INFLUENCE</span>
          </div>

          <h1 className="mt-10 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.6rem]">
            Where South African brands and creators do real business
          </h1>
          <p className="mt-4 text-lg font-medium text-blue-100">
            Real reach. Clear terms. Results you can see.
          </p>
          <p className="mt-6 leading-relaxed text-blue-100/90">
            Atomic Influence is an influencer marketing platform that brings brands and
            content creators together in one place. Creators connect their social accounts
            so brands see verified reach, then agree terms, submit content and track
            results, all inside the app. It runs on the web and installs on Android and
            iPhone.
          </p>

          <ul className="mt-10 space-y-5">
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-blue-700">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-blue-100/90">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form panel */}
      <section className="flex flex-1 items-center justify-center bg-gradient-to-b from-blue-50 to-white px-6 py-12 sm:px-12 lg:w-1/2 lg:py-16">
        <div className="w-full max-w-lg rounded-3xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-10">
          <h2 className="text-2xl font-semibold text-slate-900">Join the waiting list</h2>
          <p className="mt-2 mb-8 text-slate-600">
            Sign up as a creator or a brand and be first in the door.
          </p>
          <WaitlistForm />
        </div>
      </section>
    </main>
  );
}
