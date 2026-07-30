import { useState } from "react";
import { useParams } from "react-router-dom";

import SHOPS from "../../data/shop/shops";
import { getProductsByShop } from "../../utils/productUtils";
import { useCart } from "../../context/CartContext";

import ShopHeader from "./components/ShopHeader";
import SearchBar from "./components/SearchBar";
import ProductGrid from "./components/ProductGrid";
import FloatingCart from "./components/FloatingCart";

function ShopDetails() {
  const { id } = useParams();

  const [search, setSearch] = useState("");

  const shopId = Number(id);

  const shop = SHOPS.find((shop) => shop.id === shopId);

  if (!shop) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Shop not found
      </div>
    );
  }

  const { totalItems } = useCart();

  const products = getProductsByShop(shopId);

  // Live Search
  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  return (
    <main
      className={`min-h-screen bg-gray-50 ${
        totalItems > 0 ? "pb-28" : "pb-0"
      }`}
    >
      <ShopHeader shop={shop} />

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onFilterClick={() => console.log("Filter clicked")}
      />

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            No products found
          </h2>

          <p className="mt-2 text-gray-500">
            Try searching with a different keyword.
          </p>
        </div>
      )}

      <FloatingCart />
    </main>
  );
}

export default ShopDetails;