import Image from "next/image";
import GridOverlay from "@/components/GridOverlay";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudyBlock from "@/components/CaseStudyBlock";
import StoryGallery from "@/components/StoryGallery";
import StoryReveal from "@/components/StoryReveal";
import type { CaseStudy, WorkBlock } from "@/lib/case-study";

function StoryBlock({ block }: { block: WorkBlock }) {
  switch (block.type) {
    case "p":
      return <p className="story-p">{block.text}</p>;
    case "quote":
      // Words light up as you scroll (globals.css). --i / --n place each word
      // within the scroll range.
      return (
        <div className="story-statement">
          <p style={{ "--n": block.text.split(" ").length } as React.CSSProperties}>
            {block.text.split(" ").map((word, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      );
    case "contrast":
      return (
        <div className="story-contrast">
          {block.items.map((item) => (
            <div key={item.label} data-reveal>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      );
    case "questions":
      return (
        <ol className="story-questions">
          {block.items.map((item) => (
            <li key={item} data-reveal>{item}</li>
          ))}
        </ol>
      );
    case "flow":
      return (
        <ol className="story-flow" data-reveal>
          {block.steps.map((step, i) => (
            <li key={step} style={{ "--i": i } as React.CSSProperties}>{step}</li>
          ))}
        </ol>
      );
    case "gallery":
      return <StoryGallery images={block.images} />;
    case "list":
      return (
        <ul className="story-list">
          {block.items.map((item) => (
            <li key={item} data-reveal>{item}</li>
          ))}
        </ul>
      );
    default:
      return <CaseStudyBlock block={block} />;
  }
}

export default function CaseStudyStory({
  item,
  story,
  backHref,
  backLabel,
  next,
}: {
  item: CaseStudy;
  story: NonNullable<CaseStudy["story"]>;
  backHref: string;
  backLabel: string;
  next?: { name: string; tag: string; href: string };
}) {
  return (
    <>
      <GridOverlay />
      <Nav />
      <StoryReveal />
      <main className={`story${story.cover ? "" : " story--type"}`}>
        <header className="story-hero">
          <a href={backHref} className="work-detail-back">
            {backLabel}
          </a>
          <h1 className="story-title">{item.name}</h1>
          <dl className="story-facts">
            {story.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {story.cover && (
          <div
            className="story-cover"
            style={{ "--ratio": story.cover.width / story.cover.height } as React.CSSProperties}
          >
            <Image
              src={story.cover.src}
              alt={story.cover.alt}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: story.cover.position }}
            />
          </div>
        )}

        <div className="story-intro">
          {item.intro.map((block, i) => (
            <StoryBlock key={i} block={block} />
          ))}
        </div>

        {story.stats && (
          <dl className="story-stats">
            {story.stats.map((stat) => (
              <div key={stat.value} data-reveal>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {item.sections.map((section) => (
          <section key={section.heading} className="story-section">
            <h2>{section.heading}</h2>
            {section.blocks.map((block, i) => (
              <StoryBlock key={i} block={block} />
            ))}
          </section>
        ))}

        {next && (
          <a href={next.href} className="story-next">
            <span className="story-next-label">Next Project</span>
            <span className="story-next-name">
              {next.name} <span className="story-next-arrow" aria-hidden="true">→</span>
            </span>
            <span className="story-next-tag">{next.tag}</span>
          </a>
        )}
      </main>
      <Footer />
    </>
  );
}
