"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import {
  campaign,
  latestCompletedRound,
  nextUpcomingRound,
  slides,
} from "@/data/stitchAUniform";

function roundStatusText(): string | null {
  const done = latestCompletedRound();
  const next = nextUpcomingRound();
  const nextText = next
    ? `Set ${next.set} at ${next.school} up next`
    : "Next round coming soon";
  if (!done) return next ? nextText : null;
  return `Set ${done.set} completed at ${done.school} · ${nextText}`;
}

export default function CampaignTeaser() {
  const reduceMotion = useReducedMotion();
  const cover = slides[0];
  const status = roundStatusText();

  return (
    <section
      aria-labelledby="campaign-teaser-heading"
      className="relative overflow-hidden bg-[#03164c] py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-[-4rem] h-80 w-80 rounded-full bg-primary/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:gap-16 lg:px-12 xl:max-w-[1600px] xl:px-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:text-left"
        >
          <span className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/[0.07] px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/85">
            Featured Campaign · Now running
          </span>

          <h2
            id="campaign-teaser-heading"
            className="font-section text-[1.75rem] font-bold leading-[1.1] tracking-tight text-balance sm:text-[2.1rem] lg:text-[2.4rem] xl:text-[2.6rem]"
          >
            <span className="bg-gradient-to-r from-aqua via-teal to-primary bg-clip-text text-transparent">
              {campaign.slogan}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[52ch] text-[0.95rem] leading-relaxed text-white/75 text-pretty sm:text-base md:mx-0">
            {campaign.hook}
          </p>

          {status ? (
            <p className="mx-auto mt-6 inline-flex max-w-full items-start gap-2 rounded-xl border border-primary/25 bg-primary/10 px-3.5 py-2.5 text-left text-[0.82rem] font-medium leading-snug text-white/90 sm:text-sm md:mx-0">
              <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" weight="fill" aria-hidden />
              <span>{status}</span>
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href={campaign.href}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal to-primary px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_-14px_rgba(52,199,89,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgba(52,199,89,0.75)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#03164c] sm:text-[0.9375rem]"
            >
              See the campaign
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                weight="bold"
                aria-hidden
              />
            </Link>
            <Link
              href={campaign.giveHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#03164c] sm:text-[0.9375rem]"
            >
              Donate
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <Link
            href={campaign.href}
            aria-label="Open the Stitch-a-Uniform campaign story"
            className="group relative block w-[75%] max-w-[420px] sm:w-[60%] rounded-[1.4rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#03164c] max-md:max-w-[min(420px,calc(60vh*0.8333))] max-md:supports-[height:100dvh]:max-w-[min(420px,calc(60dvh*0.8333))] md:w-full"
          >
            <div
              className={`relative overflow-hidden rounded-[1.4rem] ring-1 ring-white/15 shadow-[0_32px_72px_-28px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                reduceMotion ? "" : "group-hover:-translate-y-1.5"
              }`}
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(max-width: 640px) 75vw, (max-width: 768px) 60vw, 420px"
                className="h-auto w-full"
              />
            </div>
          </Link>
          <p className="mt-4 text-[0.8rem] font-medium text-white/60">
            Swipe through the story &rarr;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
