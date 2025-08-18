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
import { useSearchParams, useRouter } from "next/navigation";

export default function Home() {
  const isMobile = useIsMobile(); // по умолчанию 768
  const searchParams = useSearchParams();
  const router = useRouter();

  // Separate useEffect for handling userId from URL parameters
  useEffect(() => {
    const userId = searchParams.get('userId');
    
    if (userId) {
      // Store userId in localStorage
      localStorage.setItem('userId', userId);
      console.log('User ID stored in localStorage:', userId);
      
      // Clean up URL by removing the userId parameter
      const url = new URL(window.location.href);
      url.searchParams.delete('userId');
      router.replace(url.pathname + url.search);
    }
  }, [searchParams, router]);

  // Separate useEffect for scroll to hash functionality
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
