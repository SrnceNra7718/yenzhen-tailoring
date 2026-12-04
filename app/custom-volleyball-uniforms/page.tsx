import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Volleyball Uniforms Philippines",
  description: "Request custom volleyball jerseys and team uniforms from Yenzhen Tailoring. Discuss colors, sizing, player details, and sublimation options.",
  alternates: { canonical: "/custom-volleyball-uniforms" },
};

export default function Page() {
  return <LandingPage h1="Custom Volleyball Uniforms" intro="Create coordinated sublimation volleyball uniforms for clubs, schools, and leagues with your team's colors and branding." category="Volleyball" features={["Custom colors", "Team logos", "Player names", "Individual sizing"]} faqs={[
    { question: "Can you create a complete volleyball team set?", answer: "Yes. Send the team quantity and size list so the available uniform options and package requirements can be confirmed." },
  ]} />;
}
