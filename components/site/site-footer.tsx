import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";

import { footerGroups } from "@/lib/site-nav";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/site-config";

const linkClass =
  "inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 text-base text-mist sm:px-6 sm:text-sm">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-semibold uppercase tracking-[0.18em] text-foreground">
              Uniintel
            </p>
            <p className="mt-2">
              Specialty clinic capacity — prior-auth, referrals, inbox.
            </p>
            <div className="mt-5 flex flex-col items-start space-y-1">
              <p className="font-semibold text-foreground">Tushar Khandelwal</p>
              <p>Founder, Uniintel</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`${linkClass} gap-2`}
              >
                <Mail className="h-4 w-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} gap-2 lg:mt-1`}
              >
                <ExternalLink className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
          >
            {footerGroups.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                  {group.title}
                </p>
                <ul className="mt-3 flex flex-col">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
