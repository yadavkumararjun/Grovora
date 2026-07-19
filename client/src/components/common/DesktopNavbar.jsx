import { NavLink } from "react-router-dom";

import { Menu, X, MapPin, ShoppingCart } from "lucide-react";
import Logo from "./Logo";
import LocationButton from "./LocationButton";
import { NAV_LINKS } from "../../constants/navigations";

function DesktopNavbar() {
  return (
    <nav className="hidden h-16 items-center justify-between border-b border-gray-200 bg-white px-8 md:flex">

      {/* Logo */}
      <Logo />

      {/* Navigation */}
      <div className="flex items-center gap-8">
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `font-medium transition-colors ${
                isActive
                  ? "text-green-600"
                  : "text-gray-700 hover:text-green-600"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <LocationButton />

        <NavLink
          to="/login"
          className="font-medium text-gray-700 hover:text-green-600"
        >
          Login
        </NavLink>

        <NavLink
          to="/cart"
          className="relative text-xl"
        >
          <ShoppingCart size={20}/>

          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">
            0
          </span>
        </NavLink>

      </div>

    </nav>
  );
}

export default DesktopNavbar;