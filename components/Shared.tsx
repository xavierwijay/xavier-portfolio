import { ArrowUp, ArrowUpRight } from "lucide-react";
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

export function Footer() {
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
      <div className="flex gap-8 flex-wrap items-center">
        {site.email && (
          <a className="underline-link" href={"mailto:" + site.email}>
            {site.email} <ArrowUpRight />
          </a>
        )}
        {site.upwork && <External href={site.upwork}>Upwork</External>}
        <External href={site.github}>GitHub</External>
      </div>
      <div className="end flex justify-between items-center">
        <span>
          © {new Date().getFullYear()} {site.name}.
        </span>
        <a href="#top" className="flex gap-3 items-center">
          Back to top <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
