import {
  Leaf,
  Bike,
  Store,
  BadgeIndianRupee,
} from "lucide-react";

const FEATURES = [
  {
    id: 1,
    title: "Fresh Every Morning",
    description:
      "Locally sourced vegetables and fruits delivered fresh every day.",
    icon: Leaf,
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
  },

  {
    id: 2,
    title: "Fast Delivery",
    description:
      "Quick delivery from nearby stores within minutes.",
    icon: Bike,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },

  {
    id: 3,
    title: "Verified Vendors",
    description:
      "Every shop is verified to ensure quality and reliability.",
    icon: Store,
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
  },

  {
    id: 4,
    title: "Fair Prices",
    description:
      "Buy directly from nearby vendors without unnecessary markups.",
    icon: BadgeIndianRupee,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
];

export default FEATURES;