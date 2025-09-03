"use client";

import { HoverEffect, CardTitle, CardDescription } from "@/components/ui/card-hover-effect";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sprout, MapPin, BookOpen, ShieldAlert } from "lucide-react";

const features = [
  {
    title: "Smart Crop Search",
    description:
      "Find crops suited for your region, soil, and season with AI recommendations for better yield.",
    img: "/smart-crop-search.png",
    icon: <Sprout className="h-5 w-5 text-emerald-700" aria-hidden="true" />,
  },
  {
    title: "Nearby Nurseries",
    description:
      "Discover verified nurseries for authentic seeds and saplings to save time and build trust.",
    img: "/nearby-nurseries.png",
    icon: <MapPin className="h-5 w-5 text-emerald-700" aria-hidden="true" />,
  },
  {
    title: "Growing Guides",
    description:
      "Step-by-step tutorials and expert advice to nurture crops and improve productivity.",
    img: "/growing-guides.png",
    icon: <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />,
  },
  {
    title: "Safety Alerts",
    description:
      "Instant warnings on toxic plants, pests, and unsafe fertilizers to protect farms and animals.",
    img: "/safety-alerts.png",
    icon: (
      <ShieldAlert className="h-5 w-5 text-emerald-700" aria-hidden="true" />
    ),
  },
];

export default function SolutionSection() {
  return (
    <>
      {/* Top Intro */}
      <section className="border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 md:pb-0">
          <div className="max-w-3xl">
            <h1 className="text-pretty text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-amber-300 to-green-600">
              Grow smarter. Harvest better.
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-gray-700">
              AgroSeed+ combines AI insights with trusted local data to help you
              choose the right crops, source authentic seeds, and protect your
              farm.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left side: HoverEffect feature cards */}
            <div className="lg:col-span-2">
              <HoverEffect
                items={features.map((f) => ({
                  title: (
                    <div className="flex items-center gap-2">
                      <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 ring-1 ring-emerald-100">
                        {f.icon}
                      </div>
                      <span>{f.title}</span>
                    </div>
                  ),
                  description: (
                    <div>
                      <CardDescription>{f.description}</CardDescription>
                      <div className="mt-4 overflow-hidden rounded-lg">
                        <Image
                          src={f.img || "/placeholder.svg"}
                          alt={f.title}
                          width={800}
                          height={480}
                          className="h-40 w-full object-cover group-hover:scale-105 transition-all duration-150"
                        />
                      </div>
                    </div>
                  ),
                  link: f.title, // just to keep key unique
                }))}
              />
            </div>

            {/* Right side: Side panel */}
            <motion.aside
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-xl border border-slate-200 bg-white min-h-[390px] sm:min-h-[320px]  overflow-hidden flex flex-col"
            >
              {/* Background Image */}
              <div className="absolute bottom-0 left-0 w-full pointer-events-none">
                <Image
                  src="/farmer.png"
                  alt="farmer"
                  width={800}
                  height={480}
                  className="w-full max-h-60 sm:max-h-72 md:max-h-80 object-contain object-bottom"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col p-4 sm:p-6 h-full">
                <h4 className="text-base sm:text-lg md:text-xl font-semibold text-emerald-900">
                  Guided Growth Path
                </h4>
                <p className="mt-2 text-sm sm:text-base md:text-[17px] text-gray-700 leading-relaxed">
                  Watch your journey from planning to harvest. Our AI maps optimal steps
                  for your season, soil, and local climate—so you can focus on outcomes.
                </p>
              </div>
            </motion.aside>
          </div>

          {/* CTA footer */}
          <div className="mt-12 rounded-xl border border-lime-300 bg-white p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h5 className="text-pretty text-lg md:text-xl font-semibold text-emerald-900">
                  Ready to grow with confidence?
                </h5>
                <p className="mt-1 text-sm md:text-base text-gray-700">
                  Start with personalized crop recommendations based on your
                  exact location.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  variant="outline"
                  className="border-emerald-300 text-emerald-800 bg-transparent px-4 py-2 rounded-lg"
                >
                  Learn more
                </button>
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg">
                  Get started
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
