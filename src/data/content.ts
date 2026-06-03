// Core business facts and media sourced from the current KB WordPress site.
// Images are rehosted locally under public/images/kb to avoid fragile hotlinks.

export const SITE = {
  name: "KB Landscape Design & Fine Gardening",
  short: "kb landscape",
  tagline: "Twenty-plus years of landscape design experience",
  location: "Hawaii / California / Eastern NC",
  emails: ["kbgardeners@gmail.com"],
  instagramHandle: "@kbgardeners",
  instagram: "https://www.instagram.com/kbgardeners",
  address: "Kailua-Kona, Hawaii",
};

const IMG = "/images/kb";

export const HERO_IMG = `${IMG}/hero-arboretum.jpg`;

export const HERO_FACTS = [
  "Design, build, fine gardening",
  "Residential and commercial landscapes",
  "Hawaii primary, selective mainland work",
];

export const PROOF_POINTS = [
  {
    value: "20+",
    label: "years designing, building, and maintaining landscapes",
  },
  {
    value: "3",
    label: "regions of project experience: Hawaii, California, Eastern NC",
  },
  {
    value: "1",
    label: "team carrying the work from first plan through weekly care",
  },
];

export const SERVICES = [
  {
    title: "Landscape design",
    body:
      "Site walks, measured base plans, AutoCAD drawings, hand-sketch overlays, plant palettes, reference imagery, and optional 3D fly-throughs.",
  },
  {
    title: "Build management",
    body:
      "Line-item scope, pre-demolition site protection, regular quality-control visits, contractor coordination, and final punch-list closeout.",
  },
  {
    title: "Fine gardening",
    body:
      "Weekly care, ornamental pruning, seasonal detailing, light renovations, irrigation repair, low-voltage lighting, and tree monitoring.",
  },
];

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
    src: `${IMG}/rancho-santa-fe.jpg`,
    alt: "Rancho Santa Fe estate residence landscape",
    aspect: "landscape",
    project: "Estate, Rancho Santa Fe",
    location: "California",
    year: "2023",
  },
  {
    src: `${IMG}/water-feature.jpg`,
    alt: "Custom natural stone water feature",
    aspect: "tall",
    project: "Fales residence, water feature",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/lauries-backyard.jpg`,
    alt: "Tropical backyard garden with layered palms",
    aspect: "landscape",
    project: "Laurie's garden",
    location: "Hawaii",
    year: "2024",
  },
  {
    src: `${IMG}/fales-patio.jpg`,
    alt: "Patio installation with custom stonework",
    aspect: "portrait",
    project: "Fales residence, patio",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/driveway-planting.jpg`,
    alt: "Driveway entry design with structured plantings",
    aspect: "square",
    project: "Fales driveway entry",
    location: "Hawaii",
    year: "2024",
  },
  {
    src: `${IMG}/california-estate.jpg`,
    alt: "California estate landscape build",
    aspect: "landscape",
    project: "Coastal estate",
    location: "Laguna Beach, CA",
    year: "2017",
  },
  {
    src: `${IMG}/layered-planting.jpg`,
    alt: "Close view of layered garden planting",
    aspect: "portrait",
    project: "Detail study",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/hawaii-residence.jpg`,
    alt: "Hawaii residence landscape with lush planting",
    aspect: "tall",
    project: "Private residence",
    location: "Big Island, HI",
    year: "2024",
  },
  {
    src: `${IMG}/hibiscus.jpg`,
    alt: "Hibiscus bloom in tropical planting palette",
    aspect: "square",
    project: "Tropical palette",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/planted-vessel.jpg`,
    alt: "Custom planted vessel for a California project",
    aspect: "portrait",
    project: "Vessel design",
    location: "California",
    year: "2024",
  },
  {
    src: `${IMG}/fire-pit.jpg`,
    alt: "Outdoor fire pit installation",
    aspect: "landscape",
    project: "Fales fire pit",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/fern-detail.jpg`,
    alt: "Fern detail from arboretum garden",
    aspect: "tall",
    project: "Arboretum garden",
    location: "Hawaii",
    year: "2019",
  },
  {
    src: `${IMG}/helms-landscape.jpg`,
    alt: "Helms residence front yard landscape design",
    aspect: "square",
    project: "Helms residence",
    location: "Eastern NC",
    year: "2016",
  },
  {
    src: `${IMG}/waterway-trail.jpg`,
    alt: "Waterway Trail residence landscape",
    aspect: "landscape",
    project: "Waterway Trail",
    location: "Wrightsville Beach, NC",
    year: "2015",
  },
];

export const ABOUT = {
  founderImg: `${IMG}/kelly-brooks.jpg`,
  paragraphs: [
    "Kelly Brooks started in the field with irrigation, landscape construction, and hands-on site work before earning a Bachelor's in Environmental Science and moving into designer and manager roles at high-end landscape architecture firms in Laguna Beach and Dana Point.",
    "The practice now covers design and build for residential and commercial landscapes: flora, turf, irrigation, low-voltage lighting, fire pits, water features, pools, and outdoor kitchens. After installation, KB Fine Gardening maintains the property so the design matures with intention instead of drifting season by season.",
  ],
};

export const PROCESS = {
  design: {
    label: "Design",
    image: `${IMG}/layered-planting.jpg`,
    body:
      "Every project starts on site, walking the property with the client to understand goals, budget, drainage, circulation, and the way the space should be lived in. Existing conditions are measured and photographed, then translated into a scaled plan before the concept work begins.",
  },
  build: {
    label: "Build",
    image: `${IMG}/water-feature.jpg`,
    body:
      "After design approval, the build moves through a line-item scope, pre-demolition site meeting, regular quality-control visits, and contractor coordination. Mature trees, existing hardscape, and drainage conditions are protected before the heavy work starts.",
  },
  maintain: {
    label: "Maintain",
    image: `${IMG}/lauries-backyard.jpg`,
    body:
      "Fine gardening keeps the landscape aligned with the original design. The team handles weekly care, ornamental pruning, garden detail, light renovations, irrigation assessment and repair, low-voltage lighting, and tree monitoring.",
  },
};
