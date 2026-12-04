import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finished Works Portfolio",
  description: "View completed Yenzhen Tailoring basketball, volleyball, team package, sublimation shirt, warmer, and riding sleeve projects.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
