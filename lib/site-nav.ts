import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";

export const primaryNav = [
  { label: "Prior Auth", href: "/prior-authorization" },
  { label: "Referrals", href: "/referral-management" },
  { label: "Specialties", href: "/specialties" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
] as const;

export const footerGroups = [
  {
    title: "Services",
    links: [
      ...services.map((s) => ({ label: s.navLabel, href: `/${s.slug}` })),
      { label: "How it works", href: "/how-it-works" },
      { label: "Pilot / throughput audit", href: "/pilot" },
    ],
  },
  {
    title: "Specialties",
    links: specialties.map((s) => ({
      label: s.name,
      href: `/specialties/${s.slug}`,
    })),
  },
  {
    title: "Learn",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Free tools", href: "/tools" },
      {
        label: "Cost calculator",
        href: "/tools/prior-auth-cost-calculator",
      },
      {
        label: "Leakage calculator",
        href: "/tools/referral-leakage-calculator",
      },
      { label: "Packet checklist", href: "/tools/prior-auth-packet-checklist" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "How we handle data", href: "/how-we-handle-data" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
] as const;
