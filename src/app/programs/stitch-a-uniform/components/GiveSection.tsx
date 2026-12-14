"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bank, HandCoins, Needle, Scissors, TShirt } from "@phosphor-icons/react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import DonationCopyField from "@/app/donate/components/DonationCopyField";
import { campaign, waysToHelp } from "@/data/stitchAUniform";

const wayIcons = [HandCoins, TShirt, Scissors, Needle];

export default function GiveSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="give"
      aria-labelledby="give-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-light-bg py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-primary/[0.07] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-teal/[0.08] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12">
        <div className="mb-10 sm:mb-12">
          <SectionHeader
            tag="Be Part of the Story"
            title="Help Us Stitch the Next Uniform"
            subtitle="Support the campaign through donations, sponsorships, fabric, sewing services or other contributions."
            headingId="give-heading"
          />
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {waysToHelp.map((way, i) => {
            const Icon = wayIcons[i % wayIcons.length];
            const isTeal = i % 2 === 1;
            return (
              <motion.li
                key={way.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="flex gap-4 rounded-2xl border border-gray-100/90 bg-white p-5 shadow-[0_10px_28px_-18px_rgba(31,45,47,0.2)] lg:flex-col lg:gap-3"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isTeal ? "bg-teal/10 text-teal" : "bg-primary/10 text-primary"
                  }`}
                  aria-hidden
                >
                  <Icon className="h-5 w-5" weight="duotone" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-section text-base font-semibold leading-tight text-dark-text">
                    {way.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {way.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[1.35rem] border border-gray-100/80 bg-white shadow-[0_20px_56px_-24px_rgba(31,45,47,0.25)] sm:mt-12"
        >
          <div className="h-1.5 bg-gradient-to-r from-teal via-aqua to-primary" aria-hidden />
          <div className="p-5 sm:p-7">
            <div className="mb-5 flex items-start gap-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                aria-hidden
              >
                <Bank className="h-5 w-5" weight="duotone" />
              </span>
              <div className="min-w-0">
                <h3 className="font-section text-base font-semibold leading-tight text-dark-text sm:text-[1.05rem]">
                  Send your donation
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  Add &ldquo;Stitch-a-Uniform&rdquo; and your name as the reference so we can thank you.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DonationCopyField label="MTN Mobile Money" value={campaign.momoNumber} mono />
              <DonationCopyField label={`${campaign.bankName} account`} value={campaign.bankAccount} mono />
            </div>
            <div className="mt-3">
              <DonationCopyField label="Account name" value={campaign.accountName} />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button href="/donate" variant="primary" size="lg" className="w-full sm:w-auto">
                More ways to give
              </Button>
              <Button
                href="/volunteer"
                variant="outline"
                size="lg"
                className="w-full text-primary-dark sm:w-auto"
              >
                Volunteer your skills
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
