import Image from "next/image";
import { archiveItems } from "@/lib/archive";
import type { CaseStudy } from "@/lib/case-study";

// Each card shows something from its own case study: the cover if there is one,
// otherwise its key questions or its user flow.
function CardArt({ item }: { item: CaseStudy }) {
  const { cover } = item.story;
  if (cover) {
    return (
      <Image
        src={cover.src}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
        style={{ objectPosition: cover.cardPosition }}
      />
    );
  }

  const blocks = item.sections.flatMap((section) => section.blocks);
  for (const block of blocks) {
    if (block.type === "questions") {
      return (
        <ul className="archive-art-questions">
          {block.items.map((q) => <li key={q}>{q}</li>)}
        </ul>
      );
    }
  }
  for (const block of blocks) {
    if (block.type === "flow") {
      return (
        <ul className="archive-art-flow">
          {block.steps.map((step) => <li key={step}>{step}</li>)}
        </ul>
      );
    }
  }
  return null;
}

export default function Archive() {
  return (
    <section id="archive">
      {/* app/page.tsx starts this big and centred, then shrinks it to here */}
      <div className="archive-lockup">
        <div className="archive-watermark" aria-hidden="true">Digital</div>
        <div className="archive-title-wrap">
          <h2 className="archive-title">Archive</h2>
        </div>
      </div>

      <div className="archive-gallery">
        {archiveItems.map((item) => (
          // The link is what flies in; the card inside it handles hover
          <a key={item.slug} href={`/project/${item.slug}`} className="archive-item">
            <div className="archive-card">
              <div className="archive-card-art" aria-hidden="true">
                <CardArt item={item} />
              </div>
              <div className="archive-card-body">
                <span className="archive-card-num">{item.num}</span>
                <h3 className="archive-card-title">{item.name}</h3>
                <p className="archive-card-detail">{item.metaLine2}</p>
              </div>
              <span className="archive-card-arrow" aria-hidden="true">↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
