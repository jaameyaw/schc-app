"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarBlank, CheckCircle, Hourglass, MapPin } from "@phosphor-icons/react";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  formatRoundDate,
  nextUpcomingRound,
  rounds,
} from "@/data/stitchAUniform";

export default function CampaignRounds() {
  const reduceMotion = useReducedMotion();
  const hasUpcoming = Boolean(nextUpcomingRound());

  return (
    <section
      aria-labelledby="campaign-rounds-heading"
      className="relative overflow-x-clip bg-white py-16 sm:py-20"
    >
      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-12">
        <div className="mb-10 sm:mb-12">
          <SectionHeader
            tag="Campaign Rounds"
            title="Where We've Been"
            subtitle="We're visiting government schools one round at a time. Here's the progress so far."
            headingId="campaign-rounds-heading"
          />
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rounds.map((round, i) => {
            const completed = round.status === "completed";
            return (
              <motion.li
                key={round.set}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`relative flex flex-col rounded-2xl border bg-white p-5 shadow-[0_12px_32px_-18px_rgba(31,45,47,0.22)] sm:p-6 ${
                  completed ? "border-primary/20" : "border-teal/25"
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-section text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-dark-text/60">
                    Set {round.set}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.72rem] font-semibold ${
                      completed
                        ? "bg-primary/10 text-primary-dark"
                        : "bg-teal/10 text-teal"
                    }`}
                  >
                    {completed ? (
                      <CheckCircle className="h-3.5 w-3.5" weight="fill" aria-hidden />
                    ) : (
                      <Hourglass className="h-3.5 w-3.5" weight="fill" aria-hidden />
                    )}
                    {completed ? "Completed" : "Upcoming"}
                  </span>
                </div>
                <p className="flex items-start gap-2 font-section text-lg font-semibold leading-snug text-dark-text">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" weight="fill" aria-hidden />
                  {round.school}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <CalendarBlank className="h-4 w-4 shrink-0 text-teal" weight="duotone" aria-hidden />
                  <time dateTime={round.date}>{formatRoundDate(round.date)}</time>
                </p>
              </motion.li>
            );
          })}

          {!hasUpcoming ? (
            <motion.li
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: rounds.length * 0.08 }}
              className="flex flex-col justify-center rounded-2xl border-2 border-dashed border-teal/30 bg-teal/[0.04] p-5 sm:p-6"
            >
              <span className="font-section text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-teal">
                Set {rounds.length + 1}
              </span>
              <p className="mt-2 font-section text-lg font-semibold leading-snug text-dark-text">
                Next round coming soon
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                Your support decides how many pupils we can reach next.
              </p>
            </motion.li>
          ) : null}
        </ol>
      </div>
    </section>
  );
}
