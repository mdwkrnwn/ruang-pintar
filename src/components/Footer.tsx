
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, GraduationCap, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

import { BUSINESS, NAV_LINKS, getWhatsAppLink } from "../lib/constant";
import { ScrollFade } from "./ScrollReveal";

const FOOTER_SERVICES = [
  { label: "Les Privat SD", href: "#program" },
  { label: "Les Privat SMP", href: "#program" },
  { label: "Les Privat SMA", href: "#program" },
  { label: "Informasi Biaya", href: "#harga" },
];

const FOOTER_AREAS = ["Bangil", "Beji", "Pasuruan dan sekitarnya"];

function FooterMenu({
  title,
  children,
  index = 0,
}: {
  title: string;
  children: React.ReactNode;
  index?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: "easeOut",
      }}
      className="border-b border-slate-200 lg:border-0"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left text-sm font-semibold text-[#172554] lg:cursor-default lg:py-0"
      >
        {title}

        <ChevronDown
          size={17}
          className={`text-slate-500 transition-transform duration-300 lg:hidden ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 lg:mt-5 lg:grid-rows-[1fr] lg:opacity-100 ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 lg:opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-4 pb-5 lg:pb-0">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
      <Link
        href={href}
        className="block text-sm text-slate-500 transition hover:text-primary"
      >
        {children}
      </Link>
    </motion.div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white px-6 text-[#172554]">
      <div className="mx-auto max-w-7xl py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <ScrollFade>
            <div className="max-w-sm">
              <Link href="/" className="inline-flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: -5, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-primary"
                >
                  <GraduationCap size={21} />
                </motion.div>

                <span className="text-xl font-semibold tracking-tight">
                  {BUSINESS.name}
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-sm leading-6 text-slate-500">
                Teman belajar dan pendamping prestasi melalui layanan les privat
                yang nyaman, personal, dan langsung di rumah.
              </p>

              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={getWhatsAppLink(
                    "Halo, saya ingin mengetahui informasi les privat.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#172554] transition hover:text-primary"
                >
                  Hubungi Kami
                  <ArrowUpRight size={16} />
                </a>
              </motion.div>
            </div>
          </ScrollFade>

          {/* Navigation */}
          <FooterMenu title="Navigasi" index={0}>
            {NAV_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterMenu>

          {/* Programs */}
          <FooterMenu title="Layanan" index={1}>
            {FOOTER_SERVICES.map((service) => (
              <FooterLink key={service.label} href={service.href}>
                {service.label}
              </FooterLink>
            ))}
          </FooterMenu>

          {/* Service Area */}
          <FooterMenu title="Area Layanan" index={2}>
            {FOOTER_AREAS.map((area) => (
              <motion.p
                key={area}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="text-sm text-slate-500"
              >
                {area}
              </motion.p>
            ))}

            <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-[#172554] transition hover:text-primary"
              >
                Konsultasi
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </FooterMenu>
        </div>

        {/* Bottom Bar */}
        <ScrollFade>
          <div className="mt-10 flex flex-col gap-5 border-t border-slate-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">
              © 2026 {BUSINESS.name}. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <motion.div whileHover={{ y: -2 }}>
                <Link
                  href="#about"
                  className="text-xs text-slate-500 transition hover:text-primary"
                >
                  Tentang Kami
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }}>
                <Link
                  href="#contact"
                  className="text-xs text-slate-500 transition hover:text-primary"
                >
                  Hubungi Kami
                </Link>
              </motion.div>
            </div>
          </div>
        </ScrollFade>
      </div>
    </footer>
  );
}
