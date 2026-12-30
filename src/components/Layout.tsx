import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { Navbar } from "@/components/Navbar";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Home | VN Tech Solutions",
  "/products": "Products | VN Tech Solutions",
  "/services": "Services | VN Tech Solutions",
  "/book-service": "Book Service | VN Tech Solutions",
  "/reviews": "Customer Reviews | VN Tech Solutions",
  "/about": "About Us | VN Tech Solutions",
  "/contact": "Contact Us | VN Tech Solutions",
};

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || "VN Tech Solutions | Penamaluru, Vijayawada";
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FC] text-[#081A34]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
