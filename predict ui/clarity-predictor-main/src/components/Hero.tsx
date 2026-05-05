import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-in-up">
          Predict house prices with{" "}
          <span className="text-gradient">clarity and confidence.</span>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          Leverage <span className="text-gradient font-semibold">machine learning</span> to estimate property value instantly using key features like space and layout.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <a href="#predict" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:scale-[1.03] transition-transform">
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a href="#features" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass font-medium hover:bg-white/80 transition-colors">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
