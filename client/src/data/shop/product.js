// ==========================
// Vegetables
// ==========================
import tomato from "../../assets/images/products/vegetables/tomato.png";
import potato from "../../assets/images/products/vegetables/potato.png";
import onion from "../../assets/images/products/vegetables/onion.png";
import carrot from "../../assets/images/products/vegetables/carrot.png";
import broccoli from "../../assets/images/products/vegetables/broccoli.png";
import capsicum from "../../assets/images/products/vegetables/capsicum.png";
import cauliflower from "../../assets/images/products/vegetables/cauliflower.png";

// ==========================
// Fruits
// ==========================
import apple from "../../assets/images/products/fruits/apple.png";
import banana from "../../assets/images/products/fruits/banana.png";
import mango from "../../assets/images/products/fruits/mango.png";
import orange from "../../assets/images/products/fruits/orange.png";

// ==========================
// Dairy
// ==========================
import milk from "../../assets/images/products/dairy/milk.png";
import paneer from "../../assets/images/products/dairy/paneer.png";
import butter from "../../assets/images/products/dairy/butter.png";
import ghee from "../../assets/images/products/dairy/ghee.png";

// ==========================
// Bakery
// ==========================
import bread from "../../assets/images/products/bakery/bread.png";
import brownBread from "../../assets/images/products/bakery/brown_bread.png";
import bun from "../../assets/images/products/bakery/bun.png";

// ==========================
// Beverages
// ==========================
import coconutWater from "../../assets/images/products/beverages/coconut_water.png";
import orangeJuice from "../../assets/images/products/beverages/orange_juice.png";

// ==========================
// Grains
// ==========================
import rice from "../../assets/images/products/grains/rice.png";
import wheat from "../../assets/images/products/grains/wheat.png";
import dal from "../../assets/images/products/grains/lentils.png";

export const PRODUCTS = [

  // ==========================
  // SHOP 1 : Fresh Mart
  // ==========================

  {
    id: 1,
    shopId: 1,
    name: "Fresh Tomato",
    category: "Vegetables",
    image: tomato,
    description: "Fresh farm tomatoes",
    unit: "1 kg",
    price: 40,
    originalPrice: 50,
    stock: true,
    featured: true,
    rating: 4.8,
    totalReviews: 132,
    tags: ["Fresh", "Organic"]
  },

  {
    id: 2,
    shopId: 1,
    name: "Potato",
    category: "Vegetables",
    image: potato,
    description: "Premium potatoes",
    unit: "1 kg",
    price: 32,
    originalPrice: 38,
    stock: true,
    featured: false,
    rating: 4.7,
    totalReviews: 81,
    tags: ["Fresh"]
  },

  {
    id: 3,
    shopId: 1,
    name: "Onion",
    category: "Vegetables",
    image: onion,
    description: "Fresh onions",
    unit: "1 kg",
    price: 35,
    originalPrice: 40,
    stock: true,
    featured: false,
    rating: 4.6,
    totalReviews: 73,
    tags: ["Daily Use"]
  },

  {
    id: 4,
    shopId: 1,
    name: "Carrot",
    category: "Vegetables",
    image: carrot,
    description: "Fresh carrots",
    unit: "500 g",
    price: 28,
    originalPrice: 35,
    stock: true,
    featured: true,
    rating: 4.9,
    totalReviews: 55,
    tags: ["Healthy"]
  },

  {
    id: 5,
    shopId: 1,
    name: "Apple",
    category: "Fruits",
    image: apple,
    description: "Washington apples",
    unit: "1 kg",
    price: 180,
    originalPrice: 220,
    stock: true,
    featured: true,
    rating: 4.9,
    totalReviews: 98,
    tags: ["Premium"]
  },

  {
    id: 6,
    shopId: 1,
    name: "Banana",
    category: "Fruits",
    image: banana,
    description: "Fresh bananas",
    unit: "6 pcs",
    price: 45,
    originalPrice: 55,
    stock: true,
    featured: false,
    rating: 4.8,
    totalReviews: 67,
    tags: ["Fresh"]
  },

  // ==========================
  // SHOP 2 : Green Basket
  // ==========================

  {
    id: 7,
    shopId: 2,
    name: "Tomato",
    category: "Vegetables",
    image: tomato,
    description: "Local tomatoes",
    unit: "1 kg",
    price: 38,
    originalPrice: 45,
    stock: true,
    featured: true,
    rating: 4.7,
    totalReviews: 74,
    tags: ["Fresh"]
  },

  {
    id: 8,
    shopId: 2,
    name: "Broccoli",
    category: "Vegetables",
    image: broccoli,
    description: "Organic broccoli",
    unit: "250 g",
    price: 65,
    originalPrice: 80,
    stock: true,
    featured: true,
    rating: 4.9,
    totalReviews: 43,
    tags: ["Organic"]
  },

  {
    id: 9,
    shopId: 2,
    name: "Capsicum",
    category: "Vegetables",
    image: capsicum,
    description: "Green capsicum",
    unit: "500 g",
    price: 55,
    originalPrice: 65,
    stock: true,
    featured: false,
    rating: 4.6,
    totalReviews: 32,
    tags: ["Fresh"]
  },

  {
    id: 10,
    shopId: 2,
    name: "Cauliflower",
    category: "Vegetables",
    image: cauliflower,
    description: "Farm cauliflower",
    unit: "1 pc",
    price: 40,
    originalPrice: 48,
    stock: true,
    featured: false,
    rating: 4.5,
    totalReviews: 21,
    tags: ["Farm Fresh"]
  },

  // ==========================
  // SHOP 3 : Organic Hub
  // ==========================

  {
    id: 11,
    shopId: 3,
    name: "Organic Milk",
    category: "Dairy",
    image: milk,
    description: "Fresh cow milk",
    unit: "1 L",
    price: 68,
    originalPrice: 75,
    stock: true,
    featured: true,
    rating: 4.9,
    totalReviews: 112,
    tags: ["Organic"]
  },

  {
    id: 12,
    shopId: 3,
    name: "Paneer",
    category: "Dairy",
    image: paneer,
    description: "Soft paneer",
    unit: "200 g",
    price: 95,
    originalPrice: 110,
    stock: true,
    featured: true,
    rating: 4.8,
    totalReviews: 91,
    tags: ["Protein"]
  },

  {
    id: 13,
    shopId: 3,
    name: "Butter",
    category: "Dairy",
    image: butter,
    description: "Salted butter",
    unit: "100 g",
    price: 55,
    originalPrice: 65,
    stock: true,
    featured: false,
    rating: 4.7,
    totalReviews: 45,
    tags: ["Dairy"]
  },

  {
    id: 14,
    shopId: 3,
    name: "Mango",
    category: "Fruits",
    image: mango,
    description: "Alphonso mango",
    unit: "1 kg",
    price: 280,
    originalPrice: 320,
    stock: true,
    featured: true,
    rating: 5,
    totalReviews: 139,
    tags: ["Seasonal"]
  },

  // ==========================
  // SHOP 4 : Daily Needs
  // ==========================

  {
    id: 15,
    shopId: 4,
    name: "Bread",
    category: "Bakery",
    image: bread,
    description: "Fresh bread",
    unit: "400 g",
    price: 40,
    originalPrice: 45,
    stock: true,
    featured: false,
    rating: 4.6,
    totalReviews: 52,
    tags: ["Bakery"]
  },

  {
    id: 16,
    shopId: 4,
    name: "Brown Bread",
    category: "Bakery",
    image: brownBread,
    description: "Healthy bread",
    unit: "400 g",
    price: 55,
    originalPrice: 65,
    stock: true,
    featured: true,
    rating: 4.8,
    totalReviews: 37,
    tags: ["Healthy"]
  },

  {
    id: 17,
    shopId: 4,
    name: "Orange Juice",
    category: "Beverages",
    image: orangeJuice,
    description: "Fresh juice",
    unit: "1 L",
    price: 120,
    originalPrice: 145,
    stock: true,
    featured: true,
    rating: 4.7,
    totalReviews: 40,
    tags: ["Refreshing"]
  },

  {
    id: 18,
    shopId: 4,
    name: "Coconut Water",
    category: "Beverages",
    image: coconutWater,
    description: "Natural coconut water",
    unit: "1 pc",
    price: 45,
    originalPrice: 55,
    stock: true,
    featured: false,
    rating: 4.8,
    totalReviews: 61,
    tags: ["Natural"]
  },

  // ==========================
  // SHOP 5 : Grovora Fresh
  // ==========================

  {
    id: 19,
    shopId: 5,
    name: "Premium Basmati Rice",
    category: "Grains",
    image: rice,
    description: "Premium basmati rice",
    unit: "5 kg",
    price: 540,
    originalPrice: 620,
    stock: true,
    featured: true,
    rating: 4.9,
    totalReviews: 215,
    tags: ["Premium"]
  },

  {
    id: 20,
    shopId: 5,
    name: "Whole Wheat",
    category: "Grains",
    image: wheat,
    description: "Whole wheat grains",
    unit: "5 kg",
    price: 240,
    originalPrice: 270,
    stock: true,
    featured: false,
    rating: 4.7,
    totalReviews: 83,
    tags: ["Healthy"]
  },

  {
    id: 21,
    shopId: 5,
    name: "Toor Dal",
    category: "Grains",
    image: dal,
    description: "Premium toor dal",
    unit: "1 kg",
    price: 165,
    originalPrice: 185,
    stock: true,
    featured: true,
    rating: 4.8,
    totalReviews: 104,
    tags: ["Protein"]
  },

  {
    id: 22,
    shopId: 5,
    name: "Pure Cow Ghee",
    category: "Dairy",
    image: ghee,
    description: "Traditional cow ghee",
    unit: "500 ml",
    price: 380,
    originalPrice: 420,
    stock: true,
    featured: true,
    rating: 5,
    totalReviews: 176,
    tags: ["Pure"]
  }
];