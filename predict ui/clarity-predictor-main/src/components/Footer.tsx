export function Footer() {
  return (
    <footer id="about" className="border-t border-border/60 py-12 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Regressa AI. Predict with confidence.</div>
        <div className="flex gap-6">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#predict" className="hover:text-foreground transition-colors">Predict</a>
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
