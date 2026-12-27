
"use client";

import {
  MapPin,
  House,
  Navigation,
  ArrowUpRight,
  Check,
} from "lucide-react";

import Link from "next/link";
import { motion } from "framer-motion";
import { getWhatsAppLink } from "../lib/constant";
import { WordReveal, ScrollFade } from "./ScrollReveal";

const AREAS = ["Bangil", "Beji", "Pasuruan dan sekitarnya"];

export default function ServiceArea() {
  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin menanyakan apakah layanan les privat RuangPintar tersedia di lokasi rumah saya.",
  );

  return (
    <section
      id="area"
      className="bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div>
            <ScrollFade>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-primary" />

                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Area Layanan
                </p>
              </div>
            </ScrollFade>

            <WordReveal className="mt-6 max-w-xl text-3xl leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
              Belajar Nyaman, Tanpa Perlu Keluar Rumah.
            </WordReveal>

            <ScrollFade>
              <p className="mt-6 max-w-lg text-base leading-8 text-muted">
                RuangPintar menyediakan layanan les privat dengan tutor
                yang datang langsung ke rumah siswa. Belajar lebih nyaman
                tanpa perlu menghabiskan waktu perjalanan ke tempat les.
              </p>
            </ScrollFade>

            {/* Tutor Feature */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ x: 4 }}
              className="mt-8 flex items-start gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.08, rotate: -5 }}
                transition={{ duration: 0.25 }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary"
              >
                <House size={22} strokeWidth={1.7} />
              </motion.div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Tutor Datang ke Rumah
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted">
                  Pendampingan belajar langsung di lingkungan
                  yang nyaman bagi siswa.
                </p>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Cek Area Layanan
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right Area Panel */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -4,
              transition: { duration: 0.3 },
            }}
            className="relative overflow-hidden rounded-3xl bg-blue-50 p-7 sm:p-10 lg:p-12"
          >
            {/* Decorative Background */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-100/80"
            />

            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.15 }}
              className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-100/60"
            />

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ rotate: 5, scale: 1.08 }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary shadow-sm"
              >
                <MapPin size={27} strokeWidth={1.7} />
              </motion.div>

              <ScrollFade>
                <p className="mt-8 text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                  Jangkauan Layanan
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Pasuruan,
                  <br />
                  Jawa Timur.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                  Layanan les privat untuk wilayah Bangil, Beji,
                  dan area sekitarnya. Hubungi kami untuk memastikan
                  ketersediaan tutor di lokasi Anda.
                </p>
              </ScrollFade>

              {/* Areas */}
              <div className="mt-8 space-y-3">
                {AREAS.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white/80 px-4 py-3 transition-colors hover:border-blue-300"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-primary"
                    >
                      <Check size={15} />
                    </motion.div>

                    <span className="text-sm font-medium text-foreground">
                      {area}
                    </span>
                  </motion.div>
                ))}
              </div>

              <ScrollFade>
                <div className="mt-8 flex items-center gap-2 text-xs text-muted">
                  <Navigation size={15} className="text-primary" />
                  Tutor datang langsung ke rumah siswa
                </div>
              </ScrollFade>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
