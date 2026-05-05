import { Home } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
            <Home className="w-4 h-4 text-primary-foreground" />
          </span>
          <span>Regressa AI</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#predict" className="hover:text-foreground transition-colors">Predict</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
        </div>
      </nav>
    </header>
  );
}
