import "./_group.css";
import Home from "./_Home";
import { Footer } from "./_Footer";
import { Navbar } from "./_Navbar";

export function Current() {
  return (
    <div className="aseer-preview min-h-screen bg-background text-foreground">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
