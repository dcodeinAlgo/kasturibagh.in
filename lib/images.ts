export type GalleryImage = {
  src: string;
  alt: string;
  span?: "tall" | "wide" | "square";
};

export const photos = {
  hero: {
    src: "/website-images/IMG_20250829_183748437_HDR2-scaled.webp",
    alt: "Twilight pool reflecting the cream pavilion and sunset sky at Kasturi Bagh, Jaipur",
  },
  royalAangan: {
    src: "/media/royal-aangan.webp",
    alt: "The Royal Aangan courtyard at dusk, with the lit pavilion across the lawn",
  },
  royalAanganWide: {
    src: "/website-images/IMG_20250829_190059736_HDR2-scaled.webp",
    alt: "Courtyard framed by traditional jali arches, looking toward the evening pavilion",
  },
  heritageCourtyard: {
    src: "/media/heritage-courtyard.webp",
    alt: "Heritage Courtyard — guest wing, pool and warm facade lighting at twilight",
  },
  calmHorizon: {
    src: "/media/calm-horizon.webp",
    alt: "Pool deck and guest rooms glowing against a deep blue evening sky",
  },
  guestWing: {
    src: "/website-images/IMG_20250829_185020089_HDR2-1-scaled.webp",
    alt: "Three-storey guest building beside the swimming pool at dusk",
  },
  poolDay: {
    src: "/media/pool-day.webp",
    alt: "Daytime swimming pool with white scalloped-arch wall and turquoise water",
  },
  poolDusk: {
    src: "/media/evening-bliss.webp",
    alt: "Still pool mirroring the pavilion and a painted dusk sky",
  },
  amphitheatre: {
    src: "/media/amphitheatre.webp",
    alt: "Amphitheatre building at blue hour, lit in warm gold behind a jali pergola",
  },
  gardenPavilion: {
    src: "/media/garden-pavilion.webp",
    alt: "Open garden pavilion with tiled roof, palms and manicured hedges",
  },
  mehfil: {
    src: "/media/mehfil-e-khaas.webp",
    alt: "Mehfil-e-Khaas — an open pavilion in the gardens at sunset",
  },
  marbleCorridor: {
    src: "/media/marble-corridor.webp",
    alt: "Marble corridor with scalloped arches, jali screens and crystal chandeliers",
  },
  nightArches: {
    src: "/media/night-arches.webp",
    alt: "Night colonnade of white scalloped arches with a gold dome and chandelier",
  },
  welcomeVintage: {
    src: "/media/welcome-vintage.webp",
    alt: "Vintage open-top welcome car parked against the garden foliage",
  },
  banquetHall: {
    src: "/media/banquet-hall.webp",
    alt: "Indoor banquet hall with arched walls, chandeliers and formal lounge seating",
  },
  radianceRoyalty: {
    src: "/media/radiance-royalty.webp",
    alt: "Grand indoor hall staged with velvet sofas, florals and a lit arched backdrop",
  },
  perfectVenue: {
    src: "/media/perfect-venue.webp",
    alt: "Open-air pavilion aisle leading to a floral stage under hanging globes",
  },
  weddingEntry: {
    src: "/media/wedding-entry.webp",
    alt: "Ceremonial wedding entrance with floral arches, hanging strands and chandeliers",
  },
  mandap: {
    src: "/website-images/18-1536x785.webp",
    alt: "Night wedding mandap covered in flowers, candlelight and crystal chandeliers",
  },
  charmingGrandeur: {
    src: "/media/charming-grandeur.webp",
    alt: "Night pavilion with white canopy, red drapes and a lit stone approach",
  },
  regalAmbiance: {
    src: "/media/regal-ambiance.webp",
    alt: "Illuminated cream arches forming a ceremonial walkway at dusk",
  },
  natureLuxury: {
    src: "/media/nature-luxury.webp",
    alt: "Gold-lit facade seen through a decorative metal pergola at twilight",
  },
  dreamlike: {
    src: "/media/dreamlike-getaway.webp",
    alt: "Cream pavilion with warm wall sconces, lawn and a stone path at dusk",
  },
  oasis: {
    src: "/media/oasis-comfort.webp",
    alt: "Courtyard lawn and cream pavilion with the pool edge in the foreground",
  },
  outdoorCourt: {
    src: "/media/outdoor-court.webp",
    alt: "Open stone courtyard looking toward the cream pavilion and gardens",
  },
  buildingNight: {
    src: "/website-images/3-1536x960.webp",
    alt: "Modern cream facade with vertical gold lighting against a cobalt evening sky",
  },
  pavilionDusk: {
    src: "/website-images/IMG_20250829_170121789_HDR3-1-scaled.webp",
    alt: "Garden pavilion among palms and cypress trees in the late light",
  },
  lawnCottage: {
    src: "/website-images/IMG_20250829_184835101_HDR2-1-scaled.webp",
    alt: "Single-storey cream cottage with a tiled roof, lawn and evening sconces",
  },
} as const;

export const gallery: GalleryImage[] = [
  { src: photos.hero.src, alt: photos.hero.alt, span: "wide" },
  { src: photos.marbleCorridor.src, alt: photos.marbleCorridor.alt, span: "tall" },
  { src: photos.banquetHall.src, alt: photos.banquetHall.alt, span: "tall" },
  { src: photos.weddingEntry.src, alt: photos.weddingEntry.alt, span: "wide" },
  { src: photos.poolDay.src, alt: photos.poolDay.alt, span: "square" },
  { src: photos.heritageCourtyard.src, alt: photos.heritageCourtyard.alt, span: "wide" },
  { src: photos.nightArches.src, alt: photos.nightArches.alt, span: "tall" },
  { src: photos.mandap.src, alt: photos.mandap.alt, span: "wide" },
  { src: photos.radianceRoyalty.src, alt: photos.radianceRoyalty.alt, span: "tall" },
  { src: photos.royalAanganWide.src, alt: photos.royalAanganWide.alt, span: "wide" },
  { src: photos.charmingGrandeur.src, alt: photos.charmingGrandeur.alt, span: "tall" },
  { src: photos.amphitheatre.src, alt: photos.amphitheatre.alt, span: "wide" },
  { src: photos.welcomeVintage.src, alt: photos.welcomeVintage.alt, span: "square" },
  { src: photos.regalAmbiance.src, alt: photos.regalAmbiance.alt, span: "tall" },
  { src: photos.gardenPavilion.src, alt: photos.gardenPavilion.alt, span: "wide" },
  { src: photos.perfectVenue.src, alt: photos.perfectVenue.alt, span: "tall" },
  { src: photos.guestWing.src, alt: photos.guestWing.alt, span: "wide" },
  { src: photos.mehfil.src, alt: photos.mehfil.alt, span: "wide" },
  { src: photos.buildingNight.src, alt: photos.buildingNight.alt, span: "square" },
  { src: photos.lawnCottage.src, alt: photos.lawnCottage.alt, span: "wide" },
];
