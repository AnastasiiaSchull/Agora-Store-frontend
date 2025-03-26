import "@/styles/main.css";
import Navbar from "@/components/ui/Navbar";
import {Hero} from "@/components/pages/home/Hero";
import {Categories} from "@/components/pages/home/Categories";
import {Recommendations} from "@/components/pages/home/Recommendations";
import {Footer} from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="container">     
      <Navbar />
      <Hero />
      <Categories />
      <Recommendations />
      <Footer />
    </div>
  );
}
