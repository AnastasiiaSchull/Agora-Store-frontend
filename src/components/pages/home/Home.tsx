"use client";

import "@/styles/main.css";
import Navbar from "@/components/ui/Navbar";
import NavbarMobile from "@/components/ui/NavbarMobile";
import {Hero} from "@/components/pages/home/Hero";
import {Categories} from "@/components/pages/home/Categories";
import DynamicRecommendations from "@/components/ui/DynamicRecommendations";
import {Footer} from "@/components/ui/Footer";
import {useIsMobile} from "@/hooks/useIsMobile";

export default function Home() {
    const isMobile = useIsMobile(); // по умолчанию 768

    if (isMobile === null) return null;

    return (
        <div>
            {isMobile ? <NavbarMobile/> : <Navbar/>}
            {!isMobile && <Hero/>}
            <Categories/>
            <DynamicRecommendations/>
            <Footer/>
        </div>
    );
}
