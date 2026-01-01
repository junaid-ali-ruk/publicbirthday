import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display">
      <Header />
      <main className="flex-1 flex flex-col items-center">
        <Hero />
        <Stats />
        <Features />
      </main>
      <Footer />
    </div>
  );
}