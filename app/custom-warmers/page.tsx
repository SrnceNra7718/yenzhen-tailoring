import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Warmers and Team Jackets",
  description: "Request custom sublimation warmers and team warm-up apparel for basketball and sports organizations.",
  alternates: { canonical: "/custom-warmers" },
};

export default function Page() {
  return <LandingPage h1="Custom Warmers and Warm-Up Apparel" intro="Match your warm-up apparel to your team identity with custom colors, logos, and sublimated designs." category="Warmer" features={["Custom team colors", "Team logos", "Matching uniform concepts", "Bulk team sizes"]} faqs={[
    { question: "Can warmers match my basketball jersey design?", answer: "Yes. Share your jersey or team design so the warmer concept can be discussed as a coordinated set." },
  ]} />;
}
