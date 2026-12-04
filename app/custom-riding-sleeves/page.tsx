import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Riding Sleeves Philippines",
  description: "Create custom riding sleeves with Yenzhen Tailoring. Request team, event, or organization sleeve designs and pricing.",
  alternates: { canonical: "/custom-riding-sleeves" },
};

export default function Page() {
  return <LandingPage h1="Custom Riding Sleeves" intro="Request custom riding sleeves for groups, events, teams, and organizations with your preferred artwork and team branding." category="Riding Sleeve" features={["Custom artwork", "Team branding", "Event designs", "Bulk order inquiries"]} faqs={[
    { question: "Can I use my own logo or sleeve design?", answer: "Yes. Send your logo or design reference and specify the colors and quantity you need." },
  ]} />;
}
