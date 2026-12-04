import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Basketball Uniforms Philippines",
  description: "Order custom basketball jerseys and team uniforms in the Philippines. Request a quote for sublimated basketball jerseys, shorts, and team packages.",
  alternates: { canonical: "/custom-basketball-uniforms" },
};

export default function Page() {
  return <LandingPage h1="Custom Basketball Uniforms Philippines" intro="Yenzhen Tailoring creates custom sublimation basketball jerseys for teams, schools, leagues, and organizations. Coordinate your colors, logos, player names, and numbers in one team design." category="Basketball" features={["Team colors", "Logos and lettering", "Player names and numbers", "Jersey and shorts sets"]} faqs={[
    { question: "Can you make jerseys for a complete basketball team?", answer: "Yes. You can request an individual jersey or a full team set with matching shorts and names or numbers for each player." },
    { question: "What information should I prepare?", answer: "Prepare your preferred design or logo, team colors, quantity, size breakdown, player names and numbers, and target deadline." },
  ]} />;
}
