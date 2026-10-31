import { CompoundInterestCalculator } from "components/compound-interest-calculator";

export const metadata = {
  title: "Nest Egg — Compound interest calculator",
  description:
    "Visualize how your savings can grow with compound interest over time.",
  openGraph: {
    type: "website",
    title: "Nest Egg — Compound interest calculator",
    description:
      "Visualize how your savings can grow with compound interest over time.",
  },
};

export default function HomePage() {
  return <CompoundInterestCalculator />;
}
