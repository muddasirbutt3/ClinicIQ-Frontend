import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      {/* Navbar - Fixed at top */}
      <Navbar />

      {/* Main Content - Flexible to take available space */}
      <main >
        <Outlet />
      </main>

      {/* Footer - Sticks to bottom */}
      <Footer />
    </div>
  );
}

export default Layout;
