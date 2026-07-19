import Logo from "./Logo";
import LocationButton from "./LocationButton";
import HamburgerButton from "./HamburgerButton";
import MobileDrawer from "./MobileDrawer";

function MobileNavbar({ isDrawerOpen, setIsDrawerOpen }) {
  return (
    <nav className="flex h-16 items-center justify-between px-4 md:hidden">
      <Logo />

      <div className="flex items-center gap-4">
        <LocationButton />

        <HamburgerButton
          onClick={() => setIsDrawerOpen(true)}
        />
      </div>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </nav>
  );
}

export default MobileNavbar;