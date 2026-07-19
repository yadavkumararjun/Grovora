import { NavLink } from "react-router-dom";
import { useState , useEffect } from "react";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";

function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  useEffect(() => {
  if (isDrawerOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [isDrawerOpen]);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <MobileNavbar
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
      />
      <DesktopNavbar/>

    </header>
  );
}

export default Navbar;
