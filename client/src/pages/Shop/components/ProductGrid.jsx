import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-700">
          No products found
        </h2>
        <p className="mt-2 text-gray-500">
          Try another category or search.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
}

export default ProductGrid;