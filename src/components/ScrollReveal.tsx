"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealProps = {
  children: string;
  className?: string;
};

export function WordReveal({ children, className = "" }: ScrollRevealProps) {
  const container = useRef<HTMLHeadingElement>(null);

  const words = children.split(" ");

  useGSAP(
    () => {
      if (!container.current) return;

      gsap.fromTo(
        container.current.querySelectorAll(".reveal-word"),
        {
          y: 40,
          opacity: 0,
          filter: "blur(5px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: container },
  );

  return (
    <h2 ref={container} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="reveal-word inline-block mr-[0.25em]"
        >
          {word}
        </span>
      ))}
    </h2>
  );
}

export function ScrollFade({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        container.current,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: container },
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
