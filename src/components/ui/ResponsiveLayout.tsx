"use client"
import Navbar from "./Navbar";
import NavbarMobile from "./NavbarMobile";
import "@/styles/main.css";

export default function ResponsiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="desktop-only"><Navbar /></div>
      <div className="mobile-only"><NavbarMobile /></div>
      {children}
    </>
  );
}
