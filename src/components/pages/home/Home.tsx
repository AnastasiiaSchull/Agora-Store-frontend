"use client"
import "@/styles/main.css";
import Navbar from "@/components/ui/Navbar";
import { Hero } from "@/components/pages/home/Hero";
import { Categories } from "@/components/pages/home/Categories";
import { Footer } from "@/components/ui/Footer";
import DynamicRecommendations from "@/components/ui/DynamicRecommendations";
import NavbarMobile from "@/components/ui/NavbarMobile";
import { useEffect, useState } from "react";

export default function Home() {
  const [isMobile, setIsMobile] = useState<null | boolean>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 450);
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile === null) return null; 
  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      {!isMobile && <Hero />}
      <Categories />
      <DynamicRecommendations />
      {!isMobile && <Footer />}
    </div>
  );
}
