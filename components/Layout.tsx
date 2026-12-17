import Link from "next/link";
import { ReactNode } from "react";
import { site } from "../lib/site";
import { siteContent } from "../lib/content";

function Header() {
  return (
    <header className="page-pad flex items-center justify-between py-6 md:py-8">
      <Link
        href="/"
        className="group flex items-center gap-3"
        aria-label={`${site.name} – home`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt=""
          width={28}
          height={27}
          className="h-[27px] w-[28px] transition-transform duration-500 ease-out group-hover:-rotate-12"
        />
        <span className="text-xl font-medium tracking-tight">{site.name}</span>
      </Link>
      <nav aria-label="Primary" className="flex gap-6 md:gap-10">
        <Link href="/#work" className="text-link">
          Work
        </Link>
        <Link href="/#contact" className="text-link">
          Contact
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  const { contact, clutchUrl } = siteContent;
  return (
    <footer id="contact" className="mt-32 border-t border-rule md:mt-48">
      <div className="page-pad grid gap-12 py-12 md:grid-cols-12 md:py-16">
        <h2 className="label md:col-span-4">{contact.heading}</h2>
        <address className="not-italic md:col-span-4">
          <p className="label mb-3">Studio</p>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-2xl font-light leading-snug transition-colors hover:text-accent focus-visible:text-accent md:text-3xl"
          >
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </a>
        </address>
        <div className="md:col-span-4">
          <p className="label mb-3">Phone</p>
          <a
            href={`tel:${contact.phoneHref}`}
            className="text-link text-2xl font-light md:text-3xl"
          >
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="page-pad flex flex-wrap items-center justify-between gap-4 pb-10 text-[14px] text-mute">
        <span>© {site.name}</span>
        {clutchUrl && (
          <a
            href={clutchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Reviewed on Clutch
          </a>
        )}
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
