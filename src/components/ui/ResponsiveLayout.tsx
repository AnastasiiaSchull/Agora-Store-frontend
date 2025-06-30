"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/ui/Navbar";
import NavbarMobile from "@/components/ui/NavbarMobile";

type ResponsiveLayoutProps = {
  children: React.ReactNode;
};

export default function ResponsiveLayout({ children }: ResponsiveLayoutProps) {
  const [isMobile, setIsMobile] = useState<null | boolean>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // начальная проверка
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile === null) return null;

  return (
    <>
      {isMobile ? <NavbarMobile /> : <Navbar />}
      {children}
    </>
  );
}
