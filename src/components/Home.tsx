import "../styles/main.css";
import Navbar from "@/components/layout/Navbar";
import {Hero} from "@/components/layout/Hero";
import {Categories} from "@/components/layout/Categories";
import {Recommendations} from "@/components/layout/Recommendations";
import {Footer} from "@/components/layout/Footer";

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
