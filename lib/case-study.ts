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
  /** The page opening, above the intro. */
  story: {
    /** `position` is a CSS object-position, for choosing what the crop
     *  keeps. `cardPosition` is the same for the tall Archive card. */
    cover?: StoryImage & { position?: string; cardPosition?: string };
    facts: { label: string; value: string }[];
    stats?: { value: string; label: string }[];
  };
};
