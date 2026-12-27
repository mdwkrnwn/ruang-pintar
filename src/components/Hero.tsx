"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  MapPin,
  MessageCircle,
} from "lucide-react";

import { BUSINESS, getWhatsAppLink } from "../lib/constant";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  const whatsappLink = getWhatsAppLink(
    "Halo, saya tertarik dengan layanan les privat RuangPintar. Saya ingin bertanya mengenai program dan jadwal les.",
  );

  useGSAP(
    () => {
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(".hero-label", {
          opacity: 0,
          y: 20,
          duration: 0.6,
        })
        .from(
          ".hero-word",
          {
            opacity: 0,
            y: 50,
            filter: "blur(6px)",
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.25",
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
          },
          "-=0.35",
        )
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.3",
        )
        .from(
          ".hero-info",
          {
            opacity: 0,
            y: 15,
            duration: 0.5,
          },
          "-=0.2",
        );

      gsap.from(".hero-visual", {
        opacity: 0,
        scale: 0.92,
        y: 30,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.25,
      });

      gsap.from(".hero-decoration", {
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.4,
      });

      gsap.from(".hero-strip-item", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".hero-strip",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="beranda"
      className="relative overflow-hidden bg-[#fcfbf9] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Hero Main */}
        <div className="grid grid-cols-1 items-center lg:min-h-[570px] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Heading */}
          <div className="relative z-10 order-1 max-w-xl lg:col-start-1 lg:row-start-1">
            <div className="hero-label flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-primary" />

              <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
                Les Privat · SD · SMP · SMA
              </p>
            </div>

            <h1 className="mt-5 max-w-[360px] text-[2rem] leading-[1.16] font-bold tracking-[-0.04em] text-[#172554] sm:mt-6 sm:max-w-xl sm:text-5xl sm:leading-[1.12] lg:mt-7 lg:text-[4.5rem]">
              <span className="hero-word inline-block">Belajar</span>{" "}
              <span className="hero-word inline-block">Lebih</span>{" "}
              <span className="hero-word inline-block lg:hidden">Mudah</span>
              <br className="hidden lg:block" />
              <span className="hero-word hidden lg:inline-block">
                Mudah
              </span>{" "}
              <br className="lg:hidden" />
              <span className="hero-word inline-block lg:hidden">dan</span>
              <span className="hero-word hidden lg:inline-block">dan</span>{" "}
              <br className="hidden lg:block" />
              <span className="hero-word inline-block text-primary">
                Berkembang.
              </span>
            </h1>
          </div>

          {/* Right Visual */}
          <div className="hero-visual relative order-2 mt-5 min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-0">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="hero-decoration absolute left-1/2 top-[8%] h-[75%] w-[82%] -translate-x-1/2 rounded-tl-[45%] rounded-br-[35%] bg-[#eaf2ff]" />

              <div className="hero-decoration absolute right-[12%] top-[3%] h-16 w-16 rounded-full border border-blue-200/80 sm:h-20 sm:w-20" />

              <div className="hero-decoration absolute bottom-[12%] left-[10%] h-20 w-20 rounded-full bg-[#dce9fc] sm:h-28 sm:w-28" />

              <div className="hero-decoration absolute bottom-[16%] right-[10%] h-3 w-3 rounded-full bg-blue-400" />
            </div>

            {/* People Image */}
            <div className="relative z-10 mx-auto aspect-[4/4.2] w-full max-w-[650px] overflow-visible">
              <Image
                src="/images/hero-people.webp"
                alt="Dua mentor profesional dengan laptop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center scale-[1.4] sm:scale-135 lg:scale-150"
              />
            </div>

            {/* Small Decorative Label */}
            <div className="absolute left-[3%] top-[15%] z-20 flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-white text-primary shadow-sm sm:left-[8%]">
              <BookOpen size={21} strokeWidth={1.6} />
            </div>

            <div className="absolute bottom-[12%] right-[5%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-blue-200/50 sm:right-[8%]">
              <GraduationCap size={27} strokeWidth={1.6} />
            </div>
          </div>

          {/* Description + CTA + Info */}
          <div className="relative z-10 order-3 max-w-xl lg:col-start-1 lg:row-start-2">
            <p className="hero-description mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-lg sm:leading-8 lg:mt-6">
              Pendampingan belajar yang personal dan nyaman. Tutor datang
              langsung ke rumah untuk membantu siswa memahami pelajaran dan
              berkembang sesuai kemampuannya.
            </p>

            {/* CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta group inline-flex items-center gap-2 bg-primary px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:gap-3 sm:px-6 sm:text-sm"
              >
                <MessageCircle size={18} />
                Konsultasi Sekarang
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#program"
                className="hero-cta inline-flex items-center gap-2 px-2 py-3.5 text-xs font-semibold text-[#172554] transition-colors hover:text-primary sm:px-3 sm:text-sm"
              >
                Lihat Program
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Service Info */}
            <div className="hero-info mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-9">
              <div className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                <MapPin size={16} className="text-primary" />
                Bangil, Beji & sekitarnya
              </div>

              <div className="hidden h-4 w-px bg-slate-200 sm:block" />

              <p className="text-xs text-slate-500 sm:text-sm">
                {BUSINESS.experience} pengalaman mengajar
              </p>
            </div>
          </div>
        </div>

        {/* Program Strip */}
        <div className="hero-strip mt-12 border-t border-slate-200 pt-7 lg:mt-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 sm:items-center sm:gap-6">
            <div className="hero-strip-item">
              <p className="text-sm font-semibold text-[#172554]">
                Pendampingan Belajar
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Untuk setiap jenjang
              </p>
            </div>

            <div className="hero-strip-item flex items-center gap-3 sm:border-l sm:border-slate-200 sm:pl-6">
              <GraduationCap
                size={25}
                strokeWidth={1.5}
                className="shrink-0 text-primary"
              />
              <span className="text-sm font-medium text-slate-600">
                Sekolah Dasar (SD)
              </span>
            </div>

            <div className="hero-strip-item flex items-center gap-3 sm:border-l sm:border-slate-200 sm:pl-6">
              <BookOpen
                size={24}
                strokeWidth={1.5}
                className="shrink-0 text-primary"
              />
              <span className="text-sm font-medium text-slate-600">
                Sekolah Menengah Pertama (SMP)
              </span>
            </div>

            <div className="hero-strip-item flex items-center gap-3 sm:border-l sm:border-slate-200 sm:pl-6">
              <GraduationCap
                size={25}
                strokeWidth={1.5}
                className="shrink-0 text-primary"
              />
              <span className="text-sm font-medium text-slate-600">
                Sekolah Menengah Atas (SMA)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
