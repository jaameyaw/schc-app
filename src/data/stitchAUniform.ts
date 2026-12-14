/** Single source of truth for the Stitch-a-Uniform campaign page and the
 *  home-page CampaignTeaser. To add a new round, append to `rounds`; to swap a
 *  slide graphic, replace the file in /public/images/stitch-a-uniform/. */

export interface CampaignSlide {
  src: string;
  width: number;
  height: number;
  /** Full wording of the slide, since the text is baked into the image. */
  alt: string;
}

export type RoundStatus = "completed" | "upcoming";

export interface CampaignRound {
  set: number;
  school: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  status: RoundStatus;
}

export interface WayToHelp {
  title: string;
  description: string;
}

export const campaign = {
  title: "Stitch-a-Uniform Campaign",
  slogan: "One Stitch. One Uniform. One Child in School.",
  hook: "An old, torn or undersized uniform can keep a child from feeling ready for school. We're providing free uniforms to pupils in government schools.",
  href: "/programs/stitch-a-uniform",
  giveHref: "/programs/stitch-a-uniform#give",
  accountName: "SYLFIS CHILD HEALTH CORNER LBG",
  momoNumber: "0248376721",
  bankName: "GCB BANK PLC",
  bankAccount: "6281180003338",
} as const;

export const slides: CampaignSlide[] = [
  {
    src: "/images/stitch-a-uniform/slide-01.jpeg",
    width: 1000,
    height: 1200,
    alt: "The Journey to School. Every morning, children wake up with dreams of becoming something great. They prepare for school, ready to learn, grow and discover their potential. But for some children, getting ready for school is not always easy.",
  },
  {
    src: "/images/stitch-a-uniform/slide-02.jpeg",
    width: 1000,
    height: 1200,
    alt: "The Challenge. An old, torn or undersized uniform can make a child feel uncomfortable and less confident among their peers. For some families, replacing a school uniform is an expense they struggle to meet.",
  },
  {
    src: "/images/stitch-a-uniform/slide-03.jpeg",
    width: 1000,
    height: 1200,
    alt: "More Than Just Clothing. A school uniform is more than what a child wears. It helps children feel prepared for school, promotes a sense of belonging and gives them a shared identity. Every child deserves to participate in school life with comfort and confidence.",
  },
  {
    src: "/images/stitch-a-uniform/slide-04.jpeg",
    width: 1000,
    height: 1200,
    alt: "A Small Act, A Big Difference. Sometimes, the solution begins with a needle and thread. A properly made uniform can restore comfort, encourage confidence and help a child feel ready to face another school day. That is why we believe every stitch can make a difference.",
  },
  {
    src: "/images/stitch-a-uniform/slide-05.jpeg",
    width: 1000,
    height: 1200,
    alt: "The Joy of Belonging. Imagine walking into school comfortably dressed, sitting among friends and participating without worrying about what you are wearing. A uniform may seem simple, but the confidence and sense of belonging it can support are meaningful.",
  },
  {
    src: "/images/stitch-a-uniform/slide-06.jpeg",
    width: 1041,
    height: 1200,
    alt: "Help Us Make It Possible. Through our Stitch-a-Uniform Campaign, Sylfi's Child Health Corner is working to provide free school uniforms to pupils in government schools. We want to help reduce clothing-related barriers and create more opportunities for children to attend school with confidence.",
  },
  {
    src: "/images/stitch-a-uniform/slide-07.jpeg",
    width: 954,
    height: 1200,
    alt: "Be Part of the Story. Support the Stitch-a-Uniform Campaign through donations, sponsorships, fabric, sewing services or other contributions. Kindly help us by sending in your donations via Mobile Money 0248376721 or GCB account 6281180003338, Sylfi's Child Health Corner LBG. Set 1: Attakura No. 2, 11th December 2026.",
  },
];

export const rounds: CampaignRound[] = [
  {
    set: 1,
    school: "Attakura No. 2",
    date: "2026-12-11",
    status: "completed",
  },
];

export const waysToHelp: WayToHelp[] = [
  {
    title: "Donations",
    description: "Give any amount toward fabric, tailoring and finished uniforms.",
  },
  {
    title: "Sponsorship",
    description: "Sponsor uniforms for a child, a class or a whole school.",
  },
  {
    title: "Fabric",
    description: "Donate uniform fabric to help us stitch more sets.",
  },
  {
    title: "Sewing services",
    description: "Tailors and seamstresses can volunteer their skills.",
  },
];

export function formatRoundDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function latestCompletedRound(): CampaignRound | undefined {
  return [...rounds].reverse().find((r) => r.status === "completed");
}

export function nextUpcomingRound(): CampaignRound | undefined {
  return rounds.find((r) => r.status === "upcoming");
}
