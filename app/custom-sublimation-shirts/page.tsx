import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Sublimation Shirts Philippines",
  description: "Customize sublimation shirts for teams, organizations, schools, and events with Yenzhen Tailoring. Request a quotation for your design.",
  alternates: { canonical: "/custom-sublimation-shirts" },
};

export default function Page() {
  return <LandingPage h1="Custom Sublimation Shirts" intro="Add team or organization artwork to custom sublimation shirts for events, uniforms, and merchandise." category="T-Shirt" features={["Full-color artwork", "Custom sizing", "Team branding", "Bulk inquiries"]} faqs={[
    { question: "What artwork should I send?", answer: "Send a clear logo or design reference. A print-ready file is helpful, but a draft or team concept can also be discussed." },
  ]} />;
}
