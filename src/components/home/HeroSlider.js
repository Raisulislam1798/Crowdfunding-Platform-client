"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FiArrowRight } from "react-icons/fi";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const SLIDES = [
  {
    title: "Back verified projects that actually ship",
    subtitle:
      "FundPulse pairs supporters with vetted creators so every credit moves a real, trackable milestone forward.",
    cta: "Explore Campaigns",
    href: "/campaigns",
    accent: "from-primary/90 to-primary/70",
  },
  {
    title: "Turn clean energy into brighter classrooms",
    subtitle:
      "From solar microgrids to Braille learning kits, discover community-led campaigns built for lasting local impact.",
    cta: "See Active Projects",
    href: "/campaigns",
    accent: "from-secondary/90 to-secondary/70",
  },
  {
    title: "Launch your campaign with a trust-first edge",
    subtitle:
      "Creators get a transparent review process, milestone-based funding, and a dashboard that keeps backers in the loop.",
    cta: "Start Creating",
    href: "/register",
    accent: "from-emerald-700/90 to-emerald-600/70",
  },
];

export default function HeroSlider() {
  return (
    <section className="container-page pt-8">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="overflow-hidden rounded-2xl shadow-sm"
      >
        {SLIDES.map((s) => (
          <SwiperSlide key={s.title}>
            <div
              className={`flex min-h-[320px] flex-col justify-center bg-gradient-to-br ${s.accent} px-6 py-14 text-white sm:px-12`}
            >
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-base text-white/90 sm:text-lg">
                  {s.subtitle}
                </p>
                <Link
                  href={s.href}
                  className="btn btn-light mt-6 gap-2"
                >
                  {s.cta} <FiArrowRight />
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}