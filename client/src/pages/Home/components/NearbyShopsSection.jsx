import { ArrowRight, MapPin } from "lucide-react";
import SHOPS from "../../../data/home/shops";
import ShopCard from "../../Home/components/ShopCard";

function NearbyShopsSection() {
  return (
    <section className="bg-gray-50  py-10 sm:py-20">
      <div className="mx-auto max-w-7xl -mt-10 px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
              <MapPin size={16} />
              Near Your Location
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Nearby Shops
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Discover trusted grocery stores around you and get fresh
              vegetables, fruits, dairy products and daily essentials delivered
              quickly.
            </p>
          </div>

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
            View All Shops
            <ArrowRight size={18} />
          </button>

        </div>

        {/* Shop Grid */}

        <div
          className="
            grid
            gap-8

            grid-cols-1

            sm:grid-cols-2

            lg:grid-cols-3

            xl:grid-cols-4
          "
        >
          {SHOPS.map((shop) => (
            <ShopCard
              key={shop.id}
              shop={shop}
            />
          ))}
        </div>

        {/* Mobile Button */}

        <div className="mt-10 flex justify-center md:hidden">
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
            View All Shops
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}

export default NearbyShopsSection;