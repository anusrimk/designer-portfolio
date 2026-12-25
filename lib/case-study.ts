export type StoryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type WorkBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "flow"; steps: string[] }
  | { type: "images"; images: string[] }
  | { type: "placeholders"; items: { label: string; caption: string }[] }
  // Story layout only
  | { type: "contrast"; items: { label: string; text: string }[] }
  | { type: "questions"; items: string[] }
  | { type: "gallery"; images: StoryImage[] };

export type WorkSection = {
  heading: string;
  blocks: WorkBlock[];
};

export type CaseStudy = {
  slug: string;
  num: string;
  name: string;
  tag: string;
  /** Optional image shown on hover in the Selected Works list. */
  thumb?: string;
  metaLine1: string;
  metaLine2: string;
  intro: WorkBlock[];
  sections: WorkSection[];
  /** Set this to use the editorial layout (components/CaseStudyStory.tsx). */
  story?: {
    /** `position` is a CSS object-position, for choosing what the crop keeps. */
    cover?: StoryImage & { position?: string };
    facts: { label: string; value: string }[];
    stats?: { value: string; label: string }[];
  };
};
