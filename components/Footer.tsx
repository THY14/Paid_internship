import Link from "next/link";

const footerLinks = {
  Links: [
    { label: "Home", href: "/" },
    { label: "Internships", href: "/internships" },
    { label: "Career Tips", href: "/career-tips" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "FAQs", href: "/faqs" },
  ],
  "Famous Internships": [
    { label: "Design & Creative", href: "/internships/design-creative" },
    { label: "Development", href: "/internships/development" },
    { label: "Engineering", href: "/internships/engineering" },
    { label: "Business & Marketing", href: "/internships/business-marketing" },
    { label: "Finances", href: "/internships/finances" },
  ],
  Social: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Telegram", href: "#" },
  ],
  Legal: [
    { label: "Terms of Service", href: "/TermsOfServicePage" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Account & Settings", href: "/settings" },
  ],
};

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-17.5 7.498a2.25 2.25 0 0 0 .126 4.238l3.718 1.168 1.56 4.861a1.5 1.5 0 0 0 2.56.434l2.012-2.306 3.946 2.925a2.25 2.25 0 0 0 3.494-1.54l2.25-15.75a2.25 2.25 0 0 0-1.144-2.743zM9.5 14.5l-.8 3.2-1.2-3.75 9.5-6.95-7.5 7.5z" />
    </svg>
  );
}

const socialIcons = [
  { Icon: FacebookIcon, href: "#", label: "Facebook" },
  { Icon: InstagramIcon, href: "#", label: "Instagram" },
  { Icon: TikTokIcon, href: "#", label: "TikTok" },
  { Icon: LinkedInIcon, href: "#", label: "LinkedIn" },
  { Icon: TelegramIcon, href: "#", label: "Telegram" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f5f5f5]">
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-10">
        {/* Top section */}
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          {/* Brand */}
          <div className="min-w-[220px] max-w-[260px]">
            <Link
              href="/"
              className="text-[22px] font-bold"
              style={{ color: "#c0392b" }}
            >
              PaidInternship
            </Link>
            <p className="mt-4 text-[14px] leading-6 text-[#555e6d]">
              We connect ambitious students with paid internships at companies that are actually
              worth your time.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h3 className="text-[13px] font-semibold text-[#1a202c]">{group}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-[#555e6d] hover:text-[#1a202c] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-[#dde1e7]" />

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-[14px] text-[#555e6d]">
            © {currentYear} PaidInternship. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialIcons.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="text-[#555e6d] hover:text-[#1a202c] transition-colors"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}