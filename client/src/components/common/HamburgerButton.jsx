import React from 'react'
import {
  Menu,
} from "lucide-react";
function HamburgerButton({onClick}) {
  return (
    <button
            aria-label="Open Menu"
            onClick={onClick}
            className="flex flex-col justify-center gap-1 cursor-pointer"
          >
            <Menu size={26} />
          </button>
  )
}
export default HamburgerButton ;
