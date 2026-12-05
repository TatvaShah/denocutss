import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Denocutss",
  tagline: "Fades, tapers, beard trims, curls and mullets from a barber in Newmarket and Aurora.",
  category: "Barber",
  schemaType: "HairSalon",
  area: "Newmarket, ON",
  siteUrl: "https://denocutss-ca.vercel.app",

  theme: {
    preset: "barber-bold",
  },

  hero: {
    eyebrow: "Barber in Newmarket",
    headline: "Fades, tapers and curls",
    subhead: "Denocutss is a barber serving Newmarket and Aurora, working from Empire Fadez in Newmarket. Fades, tapers, beard trims, curls and mullets. Spots fill up weekly, so book through the Squire link.",
    images: [
      { src: "/images/post-8.jpg", alt: "A textured curly top with a skin fade, seen from the side, by Denocutss", width: 1440, height: 1918 },
      { src: "/images/post-6.jpg", alt: "A curly top with a taper fade by Denocutss", width: 480, height: 852 },
      { src: "/images/post-7.jpg", alt: "A curly top with a low fade by Denocutss", width: 480, height: 852 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Fades, tapers and beard trims",
    "Curls and mullets",
    "Newmarket and Aurora",
    "Book through Squire",
  ],

  about: {
    title: "Welcome to Denocutss",
    body: [
      "Denocutss is a barber in Newmarket, Ontario, serving Newmarket and Aurora and working from Empire Fadez. Recent posts show fades, tapers, curls and mullets, and a rounded or tapered consult to help pick what suits your head shape.",
      "Spots fill up weekly. Book through the Squire link, or send an Instagram message with the word CUT.",
    ],
    image: { src: "/images/post-8.jpg", alt: "A textured curly top with a skin fade, seen from the side, by Denocutss", width: 1440, height: 1918 },
  },

  menu: {
    label: "Services",
    title: "Cuts and beard work",
    variant: "list",
    showPrices: false,
    priceNote: "Services and times are on the Squire booking page. Prices were not listed in the bio or recent posts.",
    groups: [
      {
        title: "Services",
        items: [
          { name: "Fades", description: "Posted regularly, including skin fades and low fades." },
          { name: "Tapers", description: "Rounded or tapered, with help picking what suits your head shape." },
          { name: "Beard trims", description: "Listed with fades and tapers in the bio." },
          { name: "Curls and mullets", description: "Shown in recent posts." },
        ],
      },
    ],
    footnote: "Book through Squire. You can also send an Instagram message with the word CUT.",
  },

  gallery: {
    title: "Recent cuts",
    items: [
      { src: "/images/post-8.jpg", width: 1440, height: 1918, alt: "A textured curly top with a skin fade, seen from the side, by Denocutss", caption: "A curly top with a skin fade", href: "https://www.instagram.com/p/DWIRzD7DQuh/" },
      { src: "/images/post-6.jpg", width: 480, height: 852, alt: "A curly top with a taper fade by Denocutss", caption: "A curly top with a taper", href: "https://www.instagram.com/reel/DXEwIzZDU9n/" },
      { src: "/images/post-7.jpg", width: 480, height: 852, alt: "A curly top with a low fade by Denocutss", caption: "A curly top with a low fade", href: "https://www.instagram.com/reel/DWhxwtGjU6-/" },
      { src: "/images/post-10.jpg", width: 480, height: 852, alt: "A curly top with a faded side by Denocutss", caption: "A curly top", href: "https://www.instagram.com/reel/DV_vwxdkdE7/" },
      { src: "/images/post-4.jpg", width: 480, height: 852, alt: "A wavy mullet with a beard by Denocutss", caption: "A mullet with a beard", href: "https://www.instagram.com/reel/DXzSMgoNFYV/" },
      { src: "/images/post-3.jpg", width: 480, height: 853, alt: "A side parted haircut with a beard, seen from the side, by Denocutss", caption: "A styled haircut with a beard", href: "https://www.instagram.com/reel/Df2PyVnxt1L/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "denocutss",
    embeds: ["https://www.instagram.com/p/DWIRzD7DQuh/", "https://www.instagram.com/reel/DXEwIzZDU9n/", "https://www.instagram.com/reel/DWhxwtGjU6-/"],
  },

  order: {
    label: "How to book",
    title: "Book a cut",
    intro: "Book through the Squire link. Spots fill up weekly. You can also send an Instagram message with the word CUT.",
    headerCtaLabel: "Book now",
    dmMessage: "CUT",
    links: [
      { label: "Book now", href: "https://getsqr.co/deno-1" },
      { label: "Message on Instagram", href: "https://ig.me/m/denocutss" },
    ],
    note: "Newmarket and Aurora, working from Empire Fadez in Newmarket.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the Squire booking link in the Instagram bio, or send an Instagram message with the word CUT." },
    { q: "Where do you work?", a: "From Empire Fadez in Newmarket, serving Newmarket and Aurora." },
    { q: "What do you cut?", a: "Fades, tapers, beard trims, curls and mullets." },
  ],

  contact: {
    title: "Contact",
    area: "Newmarket, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/denocutss/" },
    ],
  },

  seo: {
    title: "Denocutss | Barber in Newmarket",
    description: "Newmarket and Aurora barber for fades, tapers, beard trims, curls and mullets, working from Empire Fadez. Book through Squire.",
    keywords: ["Denocutss", "Newmarket barber", "Aurora barber", "fades Newmarket"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
