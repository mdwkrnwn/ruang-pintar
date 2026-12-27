"use client";

import { ArrowUpRight, Clock3, House, UserRound, Check } from "lucide-react";

import Link from "next/link";
import { motion } from "framer-motion";
import { getWhatsAppLink } from "../lib/constant";
import { WordReveal, ScrollFade } from "./ScrollReveal";

const DETAILS = [
  {
    icon: UserRound,
    title: "Pendampingan privat",
    description: "Fokus belajar secara personal",
  },
  {
    icon: House,
    title: "Tutor ke rumah",
    description: "Belajar nyaman di rumah siswa",
  },
  {
    icon: Clock3,
    title: "60 menit per sesi",
    description: "Durasi belajar satu jam",
  },
  {
    icon: Check,
    title: "Transportasi termasuk",
    description: "Tanpa biaya transportasi tambahan",
  },
];

export default function Pricing() {
  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin konsultasi mengenai tarif dan jadwal les privat RuangPintar.",
  );

  return (
    <section id="harga" className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <ScrollFade>
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-10 rounded-full bg-primary" />

                <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
                  Investasi Belajar
                </p>
              </div>
            </ScrollFade>

            <WordReveal className="mt-6 text-4xl leading-[1.15] font-semibold tracking-[-0.04em] text-[#172554] sm:text-5xl">
              Pendampingan Belajar yang Terjangkau.
            </WordReveal>
          </div>

          <ScrollFade>
            <p className="max-w-lg text-base leading-7 text-slate-500 lg:justify-self-end lg:pb-2 lg:text-lg lg:leading-8">
              Belajar lebih personal dengan tutor yang datang langsung ke rumah.
              Tarif sederhana, tanpa biaya transportasi tambahan.
            </p>
          </ScrollFade>
        </div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-16 border-y border-slate-200 py-10 sm:py-14"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Tarif les privat
              </p>

              <div className="mt-3 flex flex-wrap items-baseline gap-4">
                <motion.h3
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-5xl font-semibold tracking-[-0.05em] text-[#172554] sm:text-6xl lg:text-7xl"
                >
                  Rp50.000
                </motion.h3>

                <span className="text-base text-slate-400">/ 60 menit</span>
              </div>

              <p className="mt-4 text-sm text-slate-500">
                Untuk siswa SD, SMP, dan SMA
              </p>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Konsultasi Tarif & Jadwal
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Details */}
        <div className="grid grid-cols-1 gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {DETAILS.map((detail, index) => {
            const Icon = detail.icon;

            return (
              <motion.div
                key={detail.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -5 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center bg-blue-50 text-primary"
                >
                  <Icon size={20} strokeWidth={1.6} />
                </motion.div>

                <div>
                  <p className="text-sm font-semibold text-[#172554]">
                    {detail.title}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {detail.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <ScrollFade>
          <div className="mt-12 flex items-start gap-3 border-t border-slate-100 pt-6">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />

            <p className="text-xs leading-6 text-slate-400">
              Jadwal dan kebutuhan belajar dapat dikonsultasikan terlebih dahulu
              melalui WhatsApp.
            </p>
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
