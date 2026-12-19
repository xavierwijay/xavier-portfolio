import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CopyEmail } from "./CopyEmail";
import { site } from "../lib/content";

export function External({
  href,
  children,
  className = "underline-link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={19} />
    </a>
  );
}

function SocialIcon({
  network,
}: {
  network: "GitHub" | "LinkedIn" | "Instagram";
}) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      {network === "GitHub" && (
        <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.57.11.78-.25.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.11-.75.41-1.25.74-1.54-2.56-.3-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.14c0 .3.21.67.79.55A11.5 11.5 0 0 0 12 .8Z" />
      )}
      {network === "LinkedIn" && (
        <>
          <circle cx="4.5" cy="4.5" r="2.2" />
          <path d="M2.5 8.5h4v13h-4zm7 0h3.8v1.8c.8-1.4 2.1-2.2 4-2.2 3.7 0 4.7 2.3 4.7 6v7.4h-4v-7c0-2-.6-3-2.2-3-1.8 0-2.3 1.3-2.3 3.2v6.8h-4z" />
        </>
      )}
      {network === "Instagram" && (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="4.6" />
          </g>
          <circle cx="18" cy="6.3" r="1.3" />
        </>
      )}
    </svg>
  );
}

export function Footer() {
  const socials = {
    GitHub: site.github,
    LinkedIn: site.linkedin,
    Instagram: site.instagram,
  };
  return (
    <footer
      id="contact"
      className="section dark"
      data-section="Contact"
      data-tone="dark"
    >
      <p className="eyebrow">Get in touch</p>
      <h2 data-words>
        Let’s build something <em>together.</em>
      </h2>
      <div className="contact-actions">
        <a className="pill magnetic" href={"mailto:" + site.email}>
          Start a conversation <ArrowUpRight size={20} />
        </a>
        <External href={site.linkedin}>Connect on LinkedIn</External>
      </div>
      <div className="contact-links">
        <CopyEmail email={site.email} />
        <nav aria-label="Social profiles">
          {(Object.keys(socials) as (keyof typeof socials)[]).map((network) => (
            <a
              key={network}
              href={socials[network]}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon network={network} />
              {network}
            </a>
          ))}
          {site.upwork && <External href={site.upwork}>Upwork</External>}
        </nav>
      </div>
      <div className="end flex justify-between items-center">
        <span>
          © {new Date().getFullYear()} {site.fullName}
        </span>
        <a href="#top" className="flex gap-3 items-center">
          Back to top <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
