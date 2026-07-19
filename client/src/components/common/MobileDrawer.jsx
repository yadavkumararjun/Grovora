import { NavLink, Link } from "react-router-dom";
import { NAV_LINKS } from "../../constants/navigations";
import { useEffect } from "react";
import { Menu, X, MapPin, ShoppingCart } from "lucide-react";
function MobileDrawer({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen ? "visible" : "invisible pointer-events-none"
      }`}
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isOpen ? "opacity-40" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white p-5 shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-3xl font-light text-gray-700 cursor-pointer"
          >
            <X size={28} />
          </button>
        </div>

        {/* Location */}
        <div className="mt-6">
          <button className="flex w-full items-center gap-2 rounded-xl bg-green-50 px-4 py-3 font-medium text-green-700 transition hover:bg-green-100">
            <span>
              <MapPin size={18} />
            </span>
            <span>Use My Location</span>
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex flex-col">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-base font-medium transition ${
                  isActive
                    ? "bg-green-50 text-green-600"
                    : "text-gray-700 hover:bg-gray-100 hover:text-green-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-200" />

        {/* Login */}
        <Link
          to="/login"
          onClick={onClose}
          className="block rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-700"
        >
          Login / Sign Up
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          onClick={onClose}
          className="mt-4 flex items-center justify-between rounded-lg px-4 py-3 transition hover:bg-gray-100"
        >
          <span>
            <ShoppingCart size={20} /> Cart
          </span>

          <span className="rounded-full bg-green-600 px-2 py-1 text-xs font-semibold text-white">
            0
          </span>
        </Link>
      </div>
    </div>
  );
}

export default MobileDrawer;
