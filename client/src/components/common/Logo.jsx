import React from "react";
import { NavLink  , Link} from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="text-2xl font-bold text-green-600 select-none">
      Grovora
    </Link>
  );
}
