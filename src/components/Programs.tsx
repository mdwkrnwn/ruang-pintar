"use client";

import { GraduationCap, BookOpen, School, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import { getWhatsAppLink } from "../lib/constant";
import { WordReveal, ScrollFade } from "./ScrollReveal";

const PROGRAMS = [
  {
    number: "01",
    level: "SEKOLAH DASAR",
    title: "Belajar dengan Fondasi yang Kuat",
    description:
      "Pendampingan belajar untuk membantu siswa memahami materi dasar dan membangun kebiasaan belajar yang baik.",
    icon: BookOpen,
    grades: "SD",
  },
  {
    number: "02",
    level: "SEKOLAH MENENGAH PERTAMA",
    title: "Memahami Materi Lebih Mendalam",
    description:
      "Membantu siswa menghadapi materi yang semakin kompleks melalui pendampingan belajar secara privat.",
    icon: School,
    grades: "SMP",
  },
  {
    number: "03",
    level: "SEKOLAH MENENGAH ATAS",
    title: "Belajar Lebih Fokus dan Terarah",
    description:
      "Pendampingan belajar untuk membantu siswa memahami materi tingkat lanjut dan meningkatkan kesiapan akademik.",
    icon: GraduationCap,
    grades: "SMA",
  },
];

export default function Programs() {
  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin bertanya mengenai program les privat untuk jenjang pendidikan anak saya.",
  );

  return (
    <section id="program" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <ScrollFade>
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Program Belajar
            </p>
          </ScrollFade>

          <WordReveal className="mt-5 text-3xl leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
            Pendampingan untuk Setiap Jenjang.
          </WordReveal>

          <ScrollFade>
            <p className="mt-5 text-base leading-7 text-muted">
              Layanan les privat yang menyesuaikan kebutuhan belajar siswa dari
              sekolah dasar hingga sekolah menengah atas.
            </p>
          </ScrollFade>
        </div>

        {/* Program Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROGRAMS.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.article
                key={program.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.25 },
                }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/[0.04] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -5 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </motion.div>

                  <span className="text-xs font-medium tracking-widest text-slate-400">
                    {program.number}
                  </span>
                </div>

                <p className="mt-8 text-[10px] font-semibold tracking-[0.15em] text-primary">
                  {program.level}
                </p>

                <h3 className="mt-3 text-xl leading-snug font-semibold tracking-tight text-foreground">
                  {program.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {program.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-medium text-foreground">
                    Les Privat {program.grades}
                  </span>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Tanya program les ${program.grades}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <ScrollFade>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-blue-50 px-6 py-7 sm:flex-row sm:px-9">
            <div>
              <h3 className="text-base font-semibold text-foreground">
                Belum yakin program yang sesuai?
              </h3>

              <p className="mt-1 text-sm text-muted">
                Konsultasikan kebutuhan belajar anak terlebih dahulu.
              </p>
            </div>

            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Tanya via WhatsApp
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
