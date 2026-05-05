import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Predictor } from "@/components/Predictor";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Estima — ML House Price Prediction" },
      { name: "description", content: "Predict house prices instantly with a clean, machine-learning powered estimator. Enter square footage, bedrooms and bathrooms." },
      { property: "og:title", content: "Estima — ML House Price Prediction" },
      { property: "og:description", content: "Premium AI-powered house price predictor." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <Predictor />
      <Footer />
    </main>
  );
}
