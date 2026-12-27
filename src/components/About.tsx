"use client";

import { House, BookOpen, UserRound, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import { getWhatsAppLink } from "../lib/constant";
import { WordReveal, ScrollFade } from "./ScrollReveal";

const FEATURES = [
  {
    number: "01",
    icon: UserRound,
    title: "Pendampingan Personal",
    description:
      "Belajar dengan pendampingan privat agar siswa dapat lebih fokus memahami materi.",
  },
  {
    number: "02",
    icon: House,
    title: "Belajar dari Rumah",
    description:
      "Tutor datang langsung ke rumah, sehingga siswa bisa belajar dalam suasana yang lebih nyaman.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Untuk SD hingga SMA",
    description:
      "Layanan les privat untuk mendampingi kebutuhan belajar siswa di berbagai jenjang pendidikan.",
  },
];

export default function About() {
  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin mengetahui lebih lanjut tentang layanan les privat RuangPintar.",
  );

  return (
    <section id="tentang" className="bg-slate-50 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-20">
          <div>
            <ScrollFade>
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                Tentang RuangPintar
              </p>
            </ScrollFade>

            <WordReveal className="mt-5 max-w-2xl text-3xl leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
              Belajar bukan tentang siapa yang paling cepat. Tapi tentang
              memahami.
            </WordReveal>
          </div>

          <ScrollFade>
            <div>
              <p className="text-base leading-8 text-muted">
                Setiap siswa memiliki kebutuhan belajar yang berbeda.
                RuangPintar menghadirkan les privat dengan pendampingan langsung
                di rumah, membantu siswa belajar lebih fokus, memahami materi,
                dan membangun kepercayaan diri dalam proses belajar.
              </p>

              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Kenali layanan kami
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </ScrollFade>
        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid gap-10 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25 },
                }}
                className="group"
              >
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: -5, scale: 1.08 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-slate-200 transition-colors group-hover:bg-primary group-hover:text-white group-hover:ring-primary"
                  >
                    <Icon size={21} strokeWidth={1.7} />
                  </motion.div>

                  <span className="text-xs font-medium tracking-widest text-slate-400">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
