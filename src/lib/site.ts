export const SITE = {
  name: "Fitness First Gym",
  legalName: "Sheikhpura First Unisex Gym",
  tagline: "Train Like A Beast. Look Like A Champion.",
  description:
    "Sheikhpura's most premium unisex fitness destination. World-class equipment, elite trainers, and life-changing transformations - all under one roof.",
  url: "https://fitnessfirstgym.in",
  phone: "+91 97096 27701",
  phoneRaw: "+919709627701",
  whatsapp: "919709627701",
  email: "hello@fitnessfirstgym.in",
  address: "Near Shyama Sarobar Park, behind park, Sheikhpura, Bihar 811105",
  rating: 4.7,
  reviewCount: 174,
  hours: {
    weekdays: "5:00 AM - 10:30 PM",
    weekend: "6:00 AM - 9:00 PM",
  },
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    google:
      "https://www.google.com/maps/search/?api=1&query=Fitness+First+Gym+Sheikhpura",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3631.0!2d85.84!3d25.13!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSheikhpura%2C+Bihar+811105!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/membership", label: "Membership" },
  { href: "/trainers", label: "Trainers" },
  { href: "/transformations", label: "Transformations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tools", label: "Tools" },
  { href: "/contact", label: "Contact" },
] as const;
