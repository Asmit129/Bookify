import { Outlet } from "react-router-dom";
import SvgSprite from "./SvgSprite.jsx";
import Preloader from "./Preloader.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] flex flex-col">
      {/* SVG symbols */}
      <SvgSprite />

      {/* Preloader */}
      <Preloader />

      <Header />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}