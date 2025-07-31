"use client";

import "@/styles/main.css";
import Navbar from "@/components/ui/Navbar";
import NavbarMobile from "@/components/ui/NavbarMobile";
import { Hero } from "@/components/pages/home/Hero";
import { Categories } from "@/components/pages/home/Categories";
import DynamicRecommendations from "@/components/ui/DynamicRecommendations";
import { Footer } from "@/components/ui/Footer";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useEffect } from "react";

export default function Home() {
  const isMobile = useIsMobile(); // по умолчанию 768

  useEffect(() => {
    const hash = window.location.hash;

    if (hash === "#recommendations") {
      const scrollToSection = () => {
        const el = document.getElementById("recommendations");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      };

      setTimeout(scrollToSection, 200);
    }
  }, []);
  if (isMobile === null) return null;

  return (
    <div>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      {!isMobile && <Hero />}
      <Categories />
      <DynamicRecommendations />
      <Footer />
    </div>
  );
}
