export const site = {
  name: "Alina Ustinova",
  shortName: "Alina Ustinova",
  tagline: "Beauty Artist · Miami",
  location: "Miami, FL",
  yearsExperience: new Date().getFullYear() - 2019,
  phone: "+1 (305) 645-0533",
  phoneHref: "tel:+13056450533",
  instagram: "alina_ussstinova",
  instagramUrl: "https://www.instagram.com/alina_ussstinova",
  email: "", // TODO: ask Oleg
  languages: ["English", "Russian", "Ukrainian"],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/student-work", label: "Student Work" },
  { href: "/academy", label: "Academy" },
  { href: "/achievements", label: "Achievements" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export type ServiceItem = { name: string; price: string; note?: string };
export type ServiceGroup = { title: string; items: ServiceItem[] };

export const services: ServiceGroup[] = [
  {
    title: "Makeup",
    items: [
      { name: "Bridal Makeup", price: "$300" },
      { name: "Bridal Trial", price: "$250" },
      { name: "Bridesmaids / Mom of Bride", price: "$200", note: "per person" },
      { name: "Evening / Special Event", price: "$250" },
      { name: "Photoshoot Makeup", price: "$250" },
      { name: "1-on-1 Makeup Lesson", price: "$400", note: "3 hours" },
    ],
  },
  {
    title: "Brows",
    items: [
      { name: "Brow Shaping", price: "$65" },
      { name: "Brow Tinting", price: "$50" },
      { name: "Henna Brows", price: "$90" },
      { name: "Brow Lamination", price: "$150" },
      { name: "Brow Lamination + Tint", price: "$180" },
    ],
  },
  {
    title: "Nails",
    items: [
      { name: "Russian Manicure", price: "$120" },
      { name: "Russian Manicure + Gel", price: "$150" },
      { name: "Russian Pedicure", price: "$150" },
      { name: "Mani + Pedi Combo", price: "$260" },
      { name: "Nail Extensions (full set)", price: "$220" },
      { name: "Nail Art / Design", price: "from +$50" },
    ],
  },
];
