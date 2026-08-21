export const site = {
  name: "Kasturi Bagh",
  legalName: "Kasturi Bagh - The Luxury Wedding Resort",
  tagline: "The Luxury Wedding Resort",
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  domain: "https://kasturibagh.in",
  description:
    "An expansive venue in Jagatpura, Jaipur for weddings, birthdays and other gatherings — lawns, a hall, and a courtyard made for celebration.",
  google: {
    rating: 4.6,
    reviewCount: 1601,
  },
  address: {
    line1: "Infront of St. Marry Convent School",
    line2: "Village Tilawala, Airport Road, Jagatpura",
    city: "Jaipur",
    state: "Rajasthan",
    postalCode: "302017",
    country: "India",
    formatted:
      "Infront of St. Marry Convent School, Village Tilawala, Airport Road, Jagatpura, Jaipur, Rajasthan 302017",
  },
  phone: {
    display: "096723 96666",
    tel: "+919672396666",
    whatsapp: "919672396666",
  },
  hours: {
    label: "Open daily",
    closes: "Closes 7:00 pm",
    note: "Hours as listed on Google. Please enquire for event timings.",
  },
  social: {
    instagram: "https://www.instagram.com/kasturibagh_jaipur/",
    instagramHandle: "@kasturibagh_jaipur",
  },
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Kasturi%20Bagh%20The%20Luxury%20Wedding%20Resort%2C%20Infront%20of%20St.%20Marry%20Convent%20school%2C%20Village%20Tilawala%20Airport%20Road%20Jagatpura%20Jaipur%20302017",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/stay", label: "Stay" },
  { href: "/experience", label: "Experience" },
  { href: "/dining", label: "Dining" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
] as const;

export type EnquiryKind =
  | "stay"
  | "wedding"
  | "birthday"
  | "dining"
  | "event"
  | "other";

export const enquiryKinds: { value: EnquiryKind; label: string }[] = [
  { value: "wedding", label: "Wedding" },
  { value: "birthday", label: "Birthday" },
  { value: "event", label: "Event / gathering" },
  { value: "stay", label: "Stay" },
  { value: "dining", label: "Dining" },
  { value: "other", label: "Other" },
];

export function enquiryKindLabel(kind: EnquiryKind): string {
  switch (kind) {
    case "stay":
      return "Stay";
    case "wedding":
      return "Wedding";
    case "birthday":
      return "Birthday";
    case "dining":
      return "Dining";
    case "event":
      return "Event / gathering";
    case "other":
      return "Other";
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.phone.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function whatsappPrefill(kind?: EnquiryKind): string {
  const topic = kind ? enquiryKindLabel(kind) : "a stay or celebration";
  return `Hello Kasturi Bagh, I would like to enquire about ${topic}.`;
}
