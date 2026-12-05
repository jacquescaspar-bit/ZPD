"use client";

import { useState, useEffect, useRef } from "react";
import { Button, Container } from "@/components/ui";
import { formatAudWholeDollars, PRICING } from "@/lib/constants";
import { SECTION_BAND_HERO } from "@/lib/sectionBands";

const Hero = () => {
  const [hideCta, setHideCta] = useState(false);
  const [ctaThreshold, setCtaThreshold] = useState(0);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const calculateThreshold = () => {
      if (ctaRef.current) {
        const rect = ctaRef.current.getBoundingClientRect();
        setCtaThreshold(rect.top + window.scrollY);
      }
    };
    setTimeout(calculateThreshold, 100);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => {
      const { scrollY } = window;
      setHideCta(scrollY > ctaThreshold - 64);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ctaThreshold]);

  return (
    <main
      className={`relative z-10 min-h-screen overflow-hidden ${SECTION_BAND_HERO}`}
      style={{
        paddingTop: "0",
        paddingBottom: "var(--spacing-16)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-stone-100 dark:to-stone-900"
      />

      <Container
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        size="full"
      >
        <div className="relative z-10 flex animate-fade-in-up flex-col items-center justify-center text-center">
          <div className="mb-4 text-center text-6xl font-bold uppercase text-[var(--primary)] sm:text-7xl md:text-9xl">
            ZPD
          </div>

          <div className="mb-6 text-center text-4xl font-light text-[var(--gray-700)] dark:text-[var(--gray-300)] sm:text-5xl md:text-6xl">
            <span className="tracking-wide">
              <span className="text-black dark:text-white">
                SI-Personalised{" "}
              </span>
              <span className="font-[400] text-[var(--primary)]">Tutoring</span>
            </span>
          </div>

          <p className="hero-subhead mb-8 max-w-xl px-4 text-base text-gray-600 dark:text-gray-400 sm:text-lg">
            <span className="hero-subhead-clause">
              Classroom-active teachers,
            </span>{" "}
            <span className="hero-subhead-clause">
              backed by Super Intelligence.
            </span>
          </p>

          <div
            className={`mt-8 transition-opacity duration-500 ${hideCta ? "opacity-0" : "opacity-100"}`}
          >
            <Button
              ref={ctaRef}
              className="hero-cta rounded-full tracking-wide shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              id="cta-button"
              size="lg"
              variant="gradient"
              onClick={() => (window.location.href = "/enrol?plan=trial")}
            >
              Book a {formatAudWholeDollars(PRICING.trial.price / 100)}{" "}
              Discovery Session
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default Hero;
