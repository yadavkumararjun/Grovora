import { Leaf, Zap, Store, MapPin, LeafyGreenIcon, LeafyGreen } from "lucide-react";
import heroImage from "../../../assets/images/homes/hero_illustration.png";
function HeroSection() {
  return (
    <section className="bg-white pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-8">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            <span><LeafyGreen size={20}/> </span>
            Fresh • Local • Trusted
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-5xl">
            Fresh Vegetables
            <br />
            Delivered from
            <br />
            <span className="text-green-700">Nearby Local Shops</span>
          </h1>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            Discover nearby vegetable vendors, compare prices, and get fresh
            produce delivered quickly from trusted local shops around your
            location.
          </p>

          <button className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700">
            <MapPin size={20} />
            Enable Location
          </button>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Fresh Produce */}
            <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAF7] px-4 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Leaf className="h-5 w-5 text-green-600 " />
              </div>

              <div>
                <h3 className="text-[15px] font-semibold text-gray-900">
                  Fresh Produce
                </h3>
                <p className="text-xs text-gray-500">Handpicked & Hygienic</p>
              </div>
            </div>

            {/* Fast Delivery */}
            <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAF7] px-4 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-100">
                <Zap className="h-5 w-5 text-lime-600" />
              </div>

              <div>
                <h3 className="text-[15px] font-semibold text-gray-900">
                  Fast Delivery
                </h3>
                <p className="text-xs text-gray-500">Quick & On Time</p>
              </div>
            </div>

            {/* Local Vendors */}
            <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAF7] px-4 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Store className="h-5 w-5 text-green-600" />
              </div>

              <div>
                <h3 className="text-[15px] font-semibold text-gray-900">
                  Local Vendors
                </h3>
                <p className="text-xs text-gray-500">Trusted & Verified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Fresh vegetables delivered by Grovora"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
