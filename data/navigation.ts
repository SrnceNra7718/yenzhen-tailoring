export interface NavLink {
  name: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { name: "Products", href: "/products" },
  { name: "Team Packages", href: "/#team-packages" },
  { name: "Gallery", href: "/gallery" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const socialLinks = [
  ...(process.env.NEXT_PUBLIC_FACEBOOK_URL
    ? [{ name: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL }]
    : []),
  ...(process.env.NEXT_PUBLIC_INSTAGRAM_URL
    ? [{ name: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL }]
    : []),
  ...(process.env.NEXT_PUBLIC_MESSENGER_URL
    ? [{ name: "Messenger", href: process.env.NEXT_PUBLIC_MESSENGER_URL }]
    : [{ name: "Messenger", href: "https://m.me/yenzhentailoring" }]),
];

export const contactInfo = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
};
