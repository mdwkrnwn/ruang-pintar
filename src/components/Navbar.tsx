"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { BUSINESS, NAV_LINKS, getWhatsAppLink } from "../lib/constant";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappLink = getWhatsAppLink(
    "Halo, saya ingin bertanya mengenai layanan les privat RuangPintar.",
  );

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="#beranda"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: -4 }}
            transition={{ duration: 0.25 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-blue-100"
          >
            <GraduationCap size={22} strokeWidth={2.2} />
          </motion.div>

          <div>
            <p className="text-[17px] leading-none font-bold tracking-tight text-foreground">
              {BUSINESS.name}
              <span className="text-primary">.</span>
            </p>

            <p className="mt-1 text-[9px] font-medium tracking-[0.12em] text-muted uppercase">
              Private Learning
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.15 + index * 0.08,
              }}
            >
              <Link
                href={link.href}
                className="text-[13px] font-medium text-slate-600 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Desktop CTA */}
        <motion.div
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="hidden md:block"
        >
          <Link
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-primary-dark"
          >
            Konsultasi
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>

        {/* Mobile Toggle */}
        <motion.button
          type="button"
          aria-label={isOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((prev) => !prev)}
          whileTap={{ scale: 0.9 }}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-blue-50 md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.05,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block border-b border-slate-50 py-3.5 text-sm font-medium text-slate-600 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: NAV_LINKS.length * 0.05,
                }}
              >
                <Link
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  <MessageCircle size={17} />
                  Konsultasi via WhatsApp
                  <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
