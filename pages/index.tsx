import Seo from "../components/Seo";
import WorkIndex from "../components/WorkIndex";
import { projects, siteContent } from "../lib/content";

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <section className="page-pad pb-20 pt-10 md:pb-32 md:pt-24">
        <h1 className="rise max-w-[22ch] text-[clamp(32px,5.2vw,84px)] font-light leading-[1.04] tracking-[-0.025em]">
          {siteContent.intro}
        </h1>
      </section>
      <WorkIndex projects={projects} />
    </>
  );
}
