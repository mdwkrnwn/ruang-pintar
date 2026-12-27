"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BUSINESS, getWhatsAppLink } from "../lib/constant";
import { WordReveal, ScrollFade } from "./ScrollReveal";

export default function Contact() {
  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin konsultasi mengenai les privat untuk anak saya.",
  );

  return (
    <section id="contact" className="bg-[#fcfbf9] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <ScrollFade>
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-10 rounded-full bg-primary" />

                <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
                  Let&apos;s Start Learning
                </p>
              </div>
            </ScrollFade>

            <WordReveal className="mt-6 max-w-3xl text-4xl leading-[1.15] font-semibold tracking-[-0.04em] text-[#172554] sm:text-5xl lg:text-6xl">
              Setiap anak punya cara belajar yang berbeda.
            </WordReveal>
          </div>

          <ScrollFade>
            <div className="max-w-md lg:justify-self-end">
              <p className="text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
                Mari temukan pendamping belajar yang tepat. Konsultasikan
                kebutuhan belajar anak bersama {BUSINESS.name}.
              </p>

              <motion.div
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  <MessageCircle size={18} />
                  Konsultasi via WhatsApp
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>

              <p className="mt-5 text-xs leading-6 text-slate-400">
                Les privat SD, SMP, dan SMA · Bangil, Beji, dan sekitarnya
              </p>
            </div>
          </ScrollFade>
        </div>

        {/* Bottom Statement */}
        <ScrollFade>
          <div className="mt-20 border-t border-slate-200 pt-8 sm:mt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <motion.p
                whileHover={{ x: 3 }}
                className="text-sm font-medium text-[#172554]"
              >
                RuangPintar
                <span className="ml-3 font-normal text-slate-400">
                  Teman Belajar, Pendamping Prestasi
                </span>
              </motion.p>
            </div>
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
