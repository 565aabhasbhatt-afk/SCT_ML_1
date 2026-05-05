import { useState } from "react";
import { Ruler, BedDouble, Bath, Sparkles, MapPin, History, AlertCircle } from "lucide-react";

interface PredictionResult {
  predicted_price: number;
  price_range: [number, number];
  confidence: string;
}

export function Predictor() {
  const [sqft, setSqft] = useState("1850");
  const [beds, setBeds] = useState("3");
  const [baths, setBaths] = useState("2");
  const [neighborhood, setNeighborhood] = useState("Urban");
  const [age, setAge] = useState("10");
  
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          SquareFeet: Number(sqft),
          Bedrooms: Number(beds),
          Bathrooms: Number(baths),
          Neighborhood: neighborhood,
          house_age: Number(age),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get prediction from server");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Connection failed. Is the FastAPI server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="predict" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
          House <span className="text-gradient">Price Predictor</span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Enter property details to get a precise AI-powered estimate.
        </p>

        <form onSubmit={onSubmit} className="mt-12 glass rounded-3xl p-8 md:p-10 shadow-elegant text-left">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Square Feet */}
            <div>
              <label className="text-sm font-medium text-foreground/80 mb-2 block">Square Feet</label>
              <div className="relative">
                <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="number"
                  value={sqft}
                  onChange={(e) => setSqft(e.target.value)}
                  placeholder="1850"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/70 border border-border focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition-all text-foreground"
                  required
                />
              </div>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="text-sm font-medium text-foreground/80 mb-2 block">Bedrooms</label>
              <div className="relative">
                <BedDouble className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="number"
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                  placeholder="3"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/70 border border-border focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition-all text-foreground"
                  required
                />
              </div>
            </div>

            {/* Bathrooms */}
            <div>
              <label className="text-sm font-medium text-foreground/80 mb-2 block">Bathrooms</label>
              <div className="relative">
                <Bath className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="number"
                  value={baths}
                  onChange={(e) => setBaths(e.target.value)}
                  placeholder="2"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/70 border border-border focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition-all text-foreground"
                  required
                />
              </div>
            </div>

            {/* Neighborhood */}
            <div>
              <label className="text-sm font-medium text-foreground/80 mb-2 block">Neighborhood</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <select
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/70 border border-border focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition-all text-foreground appearance-none"
                >
                  <option value="Urban">Urban</option>
                  <option value="Suburb">Suburb</option>
                  <option value="Rural">Rural</option>
                </select>
              </div>
            </div>

            {/* House Age */}
            <div>
              <label className="text-sm font-medium text-foreground/80 mb-2 block">House Age (Years)</label>
              <div className="relative">
                <History className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="10"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/70 border border-border focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition-all text-foreground"
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-[1.01] active:scale-[0.99] transition-transform disabled:opacity-70 inline-flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {loading ? "Analyzing Market Data..." : "Predict Price"}
          </button>

          {error && (
            <div className="mt-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          {result && (
            <div className="mt-8 p-8 rounded-3xl bg-white/80 border border-border animate-fade-in-up text-center shadow-soft">
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Estimated Property Value</div>
              <div className="mt-3 text-5xl md:text-6xl font-bold text-gradient tracking-tight">
                ${result.predicted_price.toLocaleString()}
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="text-xs text-muted-foreground mb-1">Expected Range</div>
                  <div className="font-semibold text-foreground">
                    ${result.price_range[0].toLocaleString()} - ${result.price_range[1].toLocaleString()}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="text-xs text-muted-foreground mb-1">Model Confidence</div>
                  <div className="font-semibold text-primary">{result.confidence}</div>
                </div>
              </div>

              <div className="mt-6 text-xs text-muted-foreground italic">
                Based on {sqft} sqft · {beds} bd · {baths} ba · {neighborhood} · {age} yrs
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
