import vegetables from "../../assets/images/categories/vegetables.png"
import fruits from "../../assets/images/categories/fruits.jpg";
import dairy from "../../assets/images/categories/dairy.png";
import grains from "../../assets/images/categories/grains.png";
import bakery from "../../assets/images/categories/bakery.png";
import beverages from "../../assets/images/categories/beverages.jpg";
import dryFruits from "../../assets/images/categories/dry_fruits.jpg";

const CATEGORIES = [
  {
    id: 1,
    name: "Vegetables",
    subtitle: "Fresh & Organic",
    image: vegetables,
    bgColor: "bg-green-50",
  },
  {
    id: 2,
    name: "Fruits",
    subtitle: "Handpicked Daily",
    image: fruits,
    bgColor: "bg-red-50",
  },
  {
    id: 3,
    name: "Dairy & Eggs",
    subtitle: "Pure & Healthy",
    image: dairy,
    bgColor: "bg-blue-50",
  },
  {
    id: 4,
    name: "Grains & Pulses",
    subtitle: "Goodness of Nature",
    image: grains,
    bgColor: "bg-amber-50",
  },
  {
    id: 5,
    name: "Bakery",
    subtitle: "Freshly Baked",
    image: bakery,
    bgColor: "bg-orange-50",
  },
  {
    id: 6,
    name: "Beverages",
    subtitle: "Refreshing Drinks",
    image: beverages,
    bgColor: "bg-cyan-50",
  },
  {
    id: 7,
    name: "Dry Fruits",
    subtitle: "Premium Quality",
    image: dryFruits,
    bgColor: "bg-yellow-50",
  },
];

export default CATEGORIES;