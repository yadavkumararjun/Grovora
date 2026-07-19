import { ArrowRight } from "lucide-react";
import CATEGORIES  from "../../../data/home/categories";
import CategoryCard from "../components/CategoryCard";

function CategoriesSection() {
  return (
    <section className="bg-white py-10 -mt-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Browse Categories
            </h2>

            <p className="mt-2 text-gray-600">
              Explore fresh products from nearby local vendors.
            </p>
          </div>

          {/* Desktop Button */}
          <button
            className="
              hidden
              items-center
              gap-2
              rounded-xl
              border
              border-green-600
              px-5
              py-3
              font-semibold
              text-green-600
              transition
              hover:bg-green-600
              hover:text-white
              md:flex
            "
          >
            View All
            <ArrowRight size={18} />
          </button>

        </div>

        {/* Categories Grid */}
        <div
          className="
            grid
            grid-cols-2
            gap-5

            sm:grid-cols-3

            md:grid-cols-4

            lg:grid-cols-4

            xl:grid-cols-7
          "
        >
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <button
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-green-600
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-green-700
            "
          >
            View All Categories
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}

export default CategoriesSection;