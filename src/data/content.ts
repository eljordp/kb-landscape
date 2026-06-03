// Content sourced from kblandscapedesignandfinegardening.com (hot-linked images;
// rehost after deal close).

export const SITE = {
  name: "KB Landscape Design & Fine Gardening",
  short: "kb landscape",
  tagline: "Twenty-plus years of landscape design experience",
  location: "Hawai‘i  /  California  /  Eastern NC",
  emails: ["kbgardeners@gmail.com"],
  instagramHandle: "@kbgardeners",
  instagram: "https://www.instagram.com/kbgardeners",
  address: "Kailua-Kona, Hawai‘i",
};

const BASE = "https://kblandscapedesignandfinegardening.com/wp-content/uploads";

export const HERO_IMG = `${BASE}/2019/09/aboritum-garden-scaled.jpg`;

export type GalleryItem = {
  src: string;
  alt: string;
  aspect: "landscape" | "portrait" | "square" | "tall";
  project: string;
  location: string;
  year: string;
};

export const GALLERY: GalleryItem[] = [
  {
    src: `${BASE}/2024/07/Rancho-santa-fe-.jpg`,
    alt: "Rancho Santa Fe estate — full residence landscape",
    aspect: "landscape",
    project: "Estate, Rancho Santa Fe",
    location: "California",
    year: "2023",
  },
  {
    src: `${BASE}/2019/09/fales-waterfeature.jpg`,
    alt: "Custom water feature with natural stone",
    aspect: "tall",
    project: "Fales residence — water feature",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2024/07/lauries-backyard-pic.jpg`,
    alt: "Lauries backyard — tropical garden",
    aspect: "landscape",
    project: "Laurie's garden",
    location: "Hawai‘i",
    year: "2024",
  },
  {
    src: `${BASE}/2019/09/fales-patio.jpg`,
    alt: "Fales patio installation with custom stonework",
    aspect: "portrait",
    project: "Fales residence — patio",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2024/07/Fails-driveway-pic.jpg`,
    alt: "Driveway entry design with structured plantings",
    aspect: "square",
    project: "Fales — driveway entry",
    location: "Hawai‘i",
    year: "2024",
  },
  {
    src: `${BASE}/2019/09/ca-landscape-2.jpg`,
    alt: "California estate landscape build",
    aspect: "landscape",
    project: "Coastal estate",
    location: "Laguna Beach, CA",
    year: "2017",
  },
  {
    src: `${BASE}/2019/09/IMG_2849.jpg`,
    alt: "Garden detail — layered planting",
    aspect: "portrait",
    project: "Detail study",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2024/07/69532139441__3EC4D9EA-4986-45D2-8435-417C89D4015F-scaled.jpg`,
    alt: "Hawai‘i residence landscape",
    aspect: "tall",
    project: "Private residence",
    location: "Big Island, HI",
    year: "2024",
  },
  {
    src: `${BASE}/2019/09/hibiccus-scaled.jpg`,
    alt: "Hibiscus in bloom — Hawaii planting",
    aspect: "square",
    project: "Tropical palette",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2024/07/Pic-Pot-from-CA.jpg`,
    alt: "Custom planted vessel — California project",
    aspect: "portrait",
    project: "Vessel design",
    location: "California",
    year: "2024",
  },
  {
    src: `${BASE}/2019/09/fales-fire-pit.jpg`,
    alt: "Outdoor fire pit installation",
    aspect: "landscape",
    project: "Fales — fire pit",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2019/09/fern-from-aboritum-scaled.jpg`,
    alt: "Fern detail from arboretum project",
    aspect: "tall",
    project: "Arboretum garden",
    location: "Hawai‘i",
    year: "2019",
  },
  {
    src: `${BASE}/2019/09/helms-landscape.jpg`,
    alt: "Helms residence — front yard design",
    aspect: "square",
    project: "Helms residence",
    location: "Eastern NC",
    year: "2016",
  },
  {
    src: `${BASE}/2019/09/106-waterway-trail.jpg`,
    alt: "Waterway trail residence landscape",
    aspect: "landscape",
    project: "Waterway Trail",
    location: "Wrightsville Beach, NC",
    year: "2015",
  },
];

export const ABOUT = {
  founderImg: `${BASE}/2024/07/Hawaii-Bear-scaled.jpg`,
  // narrative paragraphs with credentials woven INLINE — not block stats
  paragraphs: [
    "Kelly Brooks started in the field — irrigation lines, hand tools, hauling stone — before earning a Bachelor's in Environmental Science and moving into designer and manager roles at high-end landscape architecture firms in Laguna Beach and Dana Point. From there: architecture and master planning in Wilmington and Wrightsville Beach, and now the Hawaiian Islands. Twenty-plus years on the same craft, three coastlines apart.",
    "The practice covers design and build for residential and commercial landscapes — flora, turf, irrigation, low-voltage lighting, fire pits, water features, pools, outdoor kitchens — drawn in AutoCAD with hand-sketched overlays and, when it helps, 3D fly-throughs. After the build, KB Fine Gardening maintains the property on a weekly cadence so it ages the way the design intended. We work with the land, the weather, and water consumption — never against them.",
  ],
};

export const PROCESS = {
  // narrative essays — not a 3-step stage grid
  design: {
    label: "Design",
    image: `${BASE}/2019/09/IMG_2849.jpg`,
    body:
      "Every project starts on the site, walking the property with the client to understand goals, budget, and the rhythm of how the build will run. We measure existing conditions, photograph the ground truth, and transfer all of it to a scaled AutoCAD plan so the design is rooted in reality, not imagination. From there: conceptual design, plant palette, reference imagery, and a walk-through on site with one major round of revisions included. The deliverable is a comprehensive landscape plan and a free construction estimate.",
  },
  build: {
    label: "Build",
    image: `${BASE}/2019/09/fales-waterfeature.jpg`,
    body:
      "Once the design is approved, a line-itemed construction contract is drawn so every scope item is on the page. We begin with a pre-demolition site meeting to protect what stays — mature trees, existing hardscape, drainage. Throughout the build, the project manager runs regular site visits for quality control and for anything the site decides to throw at us. At the end, KB Fine Gardening, the contractor, and the client walk the project together to build a punch list. Every item closes out before the job is considered complete.",
  },
  maintain: {
    label: "Maintain",
    image: `${BASE}/2024/07/lauries-backyard-pic.jpg`,
    body:
      "A landscape that took a year to build can lose its character in a season without the right hands on it. Our fine gardening team comes in on a weekly cadence — ornamental pruning, garden detail, light renovations as the plantings mature. Behind that, the W.E.T. Tec department handles water (irrigation assessment and repair), electrical (low-voltage lighting), and trees (monitoring of new and established specimens). Most of our maintenance clients have been with us for over a decade. That is the part of the business we care about most.",
  },
};

export const REVIEWS = [
  {
    quote:
      "Kelly designed and installed our entire property. Twenty years in and it still looks the way it did the week he finished.",
    author: "Estate client — Hawai‘i",
  },
  {
    quote:
      "He knows what a piece of land wants to be. Listened, then drew exactly what we couldn't put into words.",
    author: "Residential client — California",
  },
  {
    quote:
      "Detail-oriented does not begin to cover it. The plant choices alone saved us thousands on water.",
    author: "Residential client — Wrightsville Beach, NC",
  },
];
