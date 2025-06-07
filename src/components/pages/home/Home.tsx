import "@/styles/main.css";
import Navbar from "@/components/ui/Navbar";
import { Hero } from "@/components/pages/home/Hero";
import { Categories } from "@/components/pages/home/Categories";
import { Footer } from "@/components/ui/Footer";
import DynamicRecommendations from "@/components/ui/DynamicRecommendations";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Categories />
      <DynamicRecommendations />
      <Footer />
    </div>
  );
}
