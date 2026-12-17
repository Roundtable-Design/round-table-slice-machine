import Link from "next/link";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Roundtable" path="/404" noindex />
      <section className="page-pad pb-10 pt-16 md:pt-32">
        <p className="label rise">404</p>
        <h1 className="rise mt-6 max-w-[16ch] text-[clamp(36px,6vw,96px)] font-light leading-[1.02] tracking-[-0.03em]" style={{ ["--i" as string]: 1 }}>
          This page isn’t here.
        </h1>
        <p className="rise mt-8 text-xl text-mute" style={{ ["--i" as string]: 2 }}>
          <Link href="/" className="text-link text-ink">
            Back to the work
          </Link>
        </p>
      </section>
    </>
  );
}
