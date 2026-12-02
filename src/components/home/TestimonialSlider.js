"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { FiStar } from "react-icons/fi";
import "swiper/css";
import "swiper/css/pagination";

const TESTIMONIALS = [
  {
    name: "Sadia Chowdhury",
    role: "Supporter since 2024",
    photo: "/avatar.svg",
    quote:
      "I used to donate and never know what happened. On FundPulse I can see the exact school my credits helped light up, and the creator posts real milestone updates.",
  },
  {
    name: "Tanvir Ahmed",
    role: "Clean Technology Creator",
    photo: "/avatar.svg",
    quote:
      "The review process is transparent and the dashboard keeps my backers informed. I launched my solar microgrid campaign and hit 74% of goal in five weeks.",
  },
  {
    name: "Mehedi Hasan",
    role: "Supporter since 2023",
    photo: "/avatar.svg",
    quote:
      "Buying credits is simple, and the withdrawal flow for creators is fair. It feels like a platform built by people who actually care about the projects.",
  },
  {
    name: "Nusrat Jahan",
    role: "Education & Literacy Creator",
    photo: "/avatar.svg",
    quote:
      "Publishing an open-source Braille kit would have been impossible without community backing. The milestone funding model kept everything on track.",
  },
];

export default function TestimonialSlider() {
  return (
    <section className="bg-base-200/60 py-12">
      <div className="container-page">
        <h2 className="mb-6 text-center text-2xl font-bold text-ink">
          What our community says
        </h2>
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="card h-full bg-base-100 border border-base-300 p-6 shadow-sm">
                <div className="mb-3 flex gap-1 text-secondary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className="fill-current" />
                  ))}
                </div>
                <p className="text-body">“{t.quote}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <img
                    src={t.photo}
                    alt={t.name}
                    onError={(e) => {
                      if (!e.currentTarget.src.endsWith("/avatar.svg"))
                        e.currentTarget.src = "/avatar.svg";
                    }}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-body">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}