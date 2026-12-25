import type { CaseStudy, WorkBlock, WorkSection } from "./case-study";

export type { WorkBlock, WorkSection };
export type Work = CaseStudy;

export const works: Work[] = [
  {
    slug: "javascript-mumbai",
    num: "01",
    name: "JavaScript Mumbai",
    thumb: "/works/javascript-mumbai/hover.jpg",
    tag: "UI/UX Designer",
    metaLine1: "UI/UX Designer · JavaScript Mumbai",
    metaLine2: "March 2026 — Present",
    story: {
      facts: [
        { label: "Role", value: "UI/UX Designer" },
        { label: "When", value: "March 2026 — Present" },
        { label: "Worked On", value: "Website, visual system, and campaigns" },
      ],
      stats: [
        { value: "700+", label: "Registrations in a single week, from one of the campaigns I designed" },
      ],
    },
    intro: [
      {
        type: "p",
        text: "I design everything a JavaScript Mumbai member touches online: the website, the visual system, and the campaigns that get people through the door. One of those campaigns brought in 700+ registrations in a single week.",
      },
    ],
    sections: [
      {
        heading: "The Problem",
        blocks: [
          {
            type: "p",
            text: "JavaScript Mumbai's online presence didn't hang together, and finding an event and signing up for it took more effort than it should have. The site needed to show what the community is about and get people registered without friction.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "p",
            text: "I started with who actually uses the site: attendees, developers, speakers, and the wider community.",
          },
          {
            type: "p",
            text: "I mapped what each of them needed in FigJam, then turned that into the information architecture, the user flows, and finally the visual system.",
          },
        ],
      },
      {
        heading: "User Journey",
        blocks: [
          {
            type: "flow",
            steps: ["Persona", "Goals", "Pain Points", "Journey", "Technical Flow", "Interface"],
          },
        ],
      },
      {
        heading: "Low-Fidelity",
        blocks: [
          {
            type: "p",
            text: "Before opening Figma, I sketch on paper. It's the fastest way to try out layouts, hierarchy, navigation, and interactions before committing to any of them.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "p",
            text: "I built the website and its design system, and designed the campaign assets behind 700+ registrations in a single week.",
          },
          {
            type: "gallery",
            images: [
              {
                src: "/works/javascript-mumbai/hover.jpg",
                alt: "JS Community India artwork reading “Mumbai Meetup”",
                width: 800,
                height: 458,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "winvesta",
    num: "02",
    name: "Winvesta",
    thumb: "/works/winvesta/hover.jpg",
    tag: "UI/UX Lead",
    metaLine1: "UI/UX Lead · Winvesta",
    metaLine2: "May 2025 — December 2025",
    story: {
      cover: {
        src: "/works/winvesta/final-01.jpg",
        alt: "Winvesta homepage with a glowing globe under the line “The only platform for all your cross border money”",
        width: 1600,
        height: 1419,
      },
      facts: [
        { label: "Role", value: "UI/UX Lead" },
        { label: "When", value: "May 2025 — December 2025" },
        {
          label: "Worked On",
          value: "Cross-border payments, onboarding, funding, invoicing, investments, and internal tools",
        },
      ],
      stats: [
        { value: "15+", label: "Product features designed" },
        {
          value: "$1.2M+",
          label: "Processed by Winvesta Global Payments, a product whose UI revamp I worked on",
        },
      ],
    },
    intro: [
      {
        type: "p",
        text: "At Winvesta, I designed fintech products where one confusing screen could stop someone from sending money abroad or getting an invoice paid. I worked across cross-border payments, onboarding, funding, invoicing, investments, and internal tools.",
      },
      {
        type: "p",
        text: "I worked closely with the founders, engineers, growth team, and international customers, taking features from discovery through research, flows, wireframes, UI, and iteration.",
      },
    ],
    sections: [
      {
        heading: "The Problem",
        blocks: [
          {
            type: "p",
            text: "Financial products are complex by nature. Users had to deal with international transfers, KYC, funding accounts, invoices, and investments, often without knowing what the terms meant.",
          },
          {
            type: "quote",
            text: "How do we make a complicated financial process feel simple without hiding important information?",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "p",
            text: "I started with the problem, not the screen. In FigJam, I mapped who the customers were, what they were trying to do, where the existing journeys broke down, and what a better journey looked like, along with the edge cases, technical constraints, and product dependencies that shaped what we could build.",
          },
          {
            type: "contrast",
            items: [
              {
                label: "What I Found",
                text: "Mapping the old onboarding made one thing obvious: the friction was predictable, and most of it didn't need to be there. Much of the process ran manually behind the scenes, creating engineering and operations work that shouldn't have existed.",
              },
              {
                label: "What I Changed",
                text: "So I redesigned the flow around how quickly someone wants to get into the app, while keeping every compliance check a fintech product needs. Onboarding got quicker.",
              },
            ],
          },
        ],
      },
      {
        heading: "Low-Fidelity",
        blocks: [
          {
            type: "p",
            text: "I used paper sketches and low-fidelity wireframes to test the structure before investing time in visual design.",
          },
        ],
      },
      {
        heading: "From Flow to Final UI",
        blocks: [
          {
            type: "p",
            text: "Once the journey held up, I turned it into high-fidelity screens built on the product's existing design system.",
          },
          {
            type: "gallery",
            images: [
              {
                src: "/works/winvesta/final-02.jpg",
                alt: "Winvesta feature carousel, open on a card about collecting international payments",
                width: 1600,
                height: 1394,
              },
              {
                src: "/works/winvesta/hover.jpg",
                alt: "Winvesta page for investing in US stocks from India, with the app on a phone",
                width: 800,
                height: 438,
              },
            ],
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "list",
            items: [
              "Designed 15+ product features",
              "Worked on the UI revamp of Winvesta Global Payments, a product that has processed $1.2M+ in transactions",
              "Designed the invoicing page and the new onboarding pages and flows, and contributed to Funding Wallets",
              "Designed Winnit, a collaborative AI workspace with multi-model support",
            ],
          },
          {
            type: "p",
            text: "This is where I learned to design for complexity, trust, compliance, and real money, without losing the human side of the experience.",
          },
        ],
      },
    ],
  },
  {
    slug: "itm-business-school",
    num: "03",
    name: "ITM Business School",
    tag: "UX & Technology Trainer",
    metaLine1: "UX & Technology Trainer · ITM Business School",
    metaLine2: "January 2025 — February 2025",
    story: {
      facts: [
        { label: "Role", value: "UX & Technology Trainer" },
        { label: "When", value: "January 2025 — February 2025" },
        { label: "Taught", value: "UI/UX and Figma, data science, Git and GitHub, command-line workflows, scalable storage, and no-code tools" },
      ],
      stats: [{ value: "70+", label: "MBA students trained" }],
    },
    intro: [
      {
        type: "p",
        text: "I trained 70+ MBA students in UI/UX and Figma, data science, Git and GitHub, command-line workflows, scalable storage, and no-code tools.",
      },
    ],
    sections: [
      {
        heading: "The Gap",
        blocks: [
          {
            type: "p",
            text: "Most of the students understood business problems well, but had little experience turning those problems into digital products people could actually use.",
          },
        ],
      },
      {
        heading: "How I Taught It",
        blocks: [
          {
            type: "p",
            text: "Instead of teaching tools one at a time, I showed how design, technology, and business decisions connect.",
          },
          {
            type: "p",
            text: "It also made me better at explaining technical and design ideas simply.",
          },
          {
            type: "quote",
            text: "I didn't teach UX as “making screens look good.” I taught the thinking behind a product.",
          },
        ],
      },
    ],
  },
  {
    slug: "letsupgrade",
    num: "04",
    name: "LetsUpgrade",
    thumb: "/works/letsupgrade/hover.jpg",
    tag: "UX & Product Intern",
    metaLine1: "UX & Product Intern · LetsUpgrade.in",
    metaLine2: "December 2024",
    story: {
      facts: [
        { label: "Role", value: "UX & Product Intern" },
        { label: "When", value: "December 2024" },
        { label: "Worked On", value: "UX research, content flow, and engagement" },
      ],
      stats: [{ value: "1M+", label: "Users on 12thClass.com, the student platform I worked on" }],
    },
    intro: [
      {
        type: "p",
        text: "At LetsUpgrade, I worked on 12thClass.com, a platform for students with 1M+ users, focusing on UX research, content flow, and engagement.",
      },
    ],
    sections: [
      {
        heading: "The Problem",
        blocks: [
          {
            type: "p",
            text: "With that many students, getting people in wasn't the hard part. Helping them find the right information fast, and keep going without friction, was.",
          },
          {
            type: "gallery",
            images: [
              {
                src: "/works/letsupgrade/hover.jpg",
                alt: "12thClass.com homepage, offering free question papers, solutions, and entrance exam prep",
                width: 800,
                height: 439,
              },
            ],
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "p",
            text: "I paired UX review with Google Analytics data to see where students engaged and where they dropped off, looking closely at navigation, content hierarchy, accessibility, and the moments people left.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "p",
            text: "Working with the development and marketing teams, I improved navigation, content flow, and accessibility, and kept every change tied to the platform's engagement goals.",
          },
        ],
      },
    ],
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}
