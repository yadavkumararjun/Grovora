import shop1 from "../../assets/images/shops/shop1.png";
import shop2 from "../../assets/images/shops/shop2.png";
import shop3 from "../../assets/images/shops/shop3.png";
import shop4 from "../../assets/images/shops/shop4.png";
import shop5 from "../../assets/images/shops/shop5.png";
import shop_1_cover from "../../assets/images/shops/shop_1_cover.png";


const SHOPS = [
  {
    id: 1,
    slug: "fresh-mart",

    // Basic Info
    name: "Fresh Mart",
    image: shop1,
    coverImage: shop_1_cover,

    // Ratings
    rating: 4.8,
    totalReviews: 254,

    // Delivery
    distance: "0.8 km",
    deliveryTime: "15 mins",
    deliveryFee: 20,
    freeDeliveryAbove: 299,
    minimumOrder: 100,

    // Status
    status: "Open",
    isOpen: true,

    // Address
    address: "Sector 5, Kharghar, Navi Mumbai",

    // Contact
    phone: "+91 9876543210",

    // Timings
    openingTime: "7:00 AM",
    closingTime: "10:00 PM",

    // Description
    description:
      "Fresh vegetables and fruits sourced daily from local farmers.",

    // Tags
    tags: ["Fresh", "Organic", "Fast Delivery"],

    featured: true,
  },

  {
    id: 2,
    slug: "green-basket",

    name: "Green Basket",
    image: shop2,
    coverImage: shop2,

    rating: 4.7,
    totalReviews: 196,

    distance: "1.2 km",
    deliveryTime: "20 mins",
    deliveryFee: 25,
    freeDeliveryAbove: 399,
    minimumOrder: 150,

    status: "Open",
    isOpen: true,

    address: "CBD Belapur, Navi Mumbai",

    phone: "+91 9812345678",

    openingTime: "6:30 AM",
    closingTime: "9:30 PM",

    description:
      "Seasonal fruits, vegetables, and dairy products at affordable prices.",

    tags: ["Budget Friendly", "Fresh", "Local"],

    featured: true,
  },

  {
    id: 3,
    slug: "organic-fresh",

    name: "Organic Fresh",
    image: shop3,
    coverImage: shop3,

    rating: 4.9,
    totalReviews: 342,

    distance: "2.1 km",
    deliveryTime: "25 mins",
    deliveryFee: 30,
    freeDeliveryAbove: 499,
    minimumOrder: 200,

    status: "Open",
    isOpen: true,

    address: "Vashi, Navi Mumbai",

    phone: "+91 9898989898",

    openingTime: "7:00 AM",
    closingTime: "9:00 PM",

    description:
      "Certified organic vegetables, fruits, grains, and healthy grocery items.",

    tags: ["Organic", "Premium", "Healthy"],

    featured: false,
  },

  {
    id: 4,
    slug: "daily-harvest",

    name: "Daily Harvest",
    image: shop4,
    coverImage: shop4,

    rating: 4.6,
    totalReviews: 175,

    distance: "1.7 km",
    deliveryTime: "18 mins",
    deliveryFee: 15,
    freeDeliveryAbove: 299,
    minimumOrder: 100,

    status: "Closed",
    isOpen: false,

    address: "Nerul, Navi Mumbai",

    phone: "+91 9765432101",

    openingTime: "7:00 AM",
    closingTime: "8:00 PM",

    description:
      "Daily fresh vegetables, fruits, and household essentials with quick delivery.",

    tags: ["Fast Delivery", "Affordable", "Fresh"],

    featured: false,
  },

  {
    id: 5,
    slug: "farm-fresh",
    name: "Farm Fresh",
    image: shop5,
    coverImage: shop5,

    rating: 4.9,
    totalReviews: 412,

    distance: "2.5 km",
    deliveryTime: "30 mins",
    deliveryFee: 35,
    freeDeliveryAbove: 599,
    minimumOrder: 250,

    status: "Open",
    isOpen: true,

    address: "Panvel, Navi Mumbai",

    phone: "+91 9123456789",

    openingTime: "6:00 AM",
    closingTime: "10:00 PM",

    description:
      "Premium farm-direct vegetables, fruits, dairy, and dry fruits delivered fresh every day.",

    tags: ["Farm Direct", "Premium", "Best Seller"],

    featured: true,
  },
];
export default SHOPS;