import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import house from "@/assets/feature-house.jpg";
import analytics from "@/assets/feature-analytics.jpg";
import building from "@/assets/feature-instant.jpg";

const features = [
  {
    title: "Accurate Price Estimation",
    desc: "Get reliable house price predictions using a trained linear regression model based on real-world housing data.",
    img: house,
  },
  {
    title: "Smart Feature Analysis",
    desc: "Our model evaluates square footage, bedrooms, and bathrooms to deliver precise and meaningful insights.",
    img: analytics,
  },
  {
    title: "Instant Predictions",
    desc: "No delays, no complexity — enter your data and receive results in real-time.",
    img: building,
  },
];

function FeatureRow({ f, i }: { f: typeof features[number]; i: number }) {
  const ref = useReveal<HTMLDivElement>();
  const reverse = i % 2 === 1;
  return (
    <div
      ref={ref}
      className={`reveal grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
    >
      <div className="relative group">
        <div className="absolute -inset-4 bg-gradient-primary opacity-10 blur-2xl rounded-3xl group-hover:opacity-20 transition-opacity" />
        <div className="relative overflow-hidden rounded-3xl shadow-card hover-lift">
          <img src={f.img} alt={f.title} loading="lazy" width={1280} height={960} className="w-full h-auto aspect-[4/3] object-cover" />
        </div>
      </div>
      <div>
        <div className="text-sm font-medium text-primary mb-3">0{i + 1} — Feature</div>
        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">{f.title}</h3>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{f.desc}</p>
        <button className="mt-8 group inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
          Learn More
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="py-32 bg-gradient-soft">
      <div className="max-w-6xl mx-auto px-6 space-y-32">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Designed for <span className="text-gradient">precision.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Three pillars that make house price prediction effortless.
          </p>
        </div>
        {features.map((f, i) => (
          <FeatureRow key={f.title} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}
