import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  MapPin,
  Clock,
  Info,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ShopHeader({ shop }) {
  const navigate = useNavigate();

  return (
    <section className="bg-white pb-6">
      {/* Cover Image & Overlay Navigation */}
      <div className="relative h-56 w-full sm:h-64 lg:h-80">
        <img
          src={shop.coverImage}
          alt={`${shop.name} cover`}
          className="h-full w-full rounded-b-3xl object-cover"
        />
        
        {/* Floating Header Actions */}
        <div className="absolute left-0 top-0 flex w-full items-center justify-between p-4">
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-3">
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm backdrop-blur transition hover:bg-white">
              <Heart size={20} />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm backdrop-blur transition hover:bg-white">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Shop Information Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Profile Image & Status */}
        <div className="relative -mt-12 flex items-end justify-between sm:-mt-16">
          <img
            src={shop.image}
            alt={shop.name}
            className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-md sm:h-32 sm:w-32"
          />
          <div className="mb-2">
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold shadow-sm ${
                shop.isOpen
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {shop.isOpen ? "🟢 Open Now" : "○ Closed"}
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mt-4">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {shop.name}
          </h1>
          <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-gray-500 sm:text-base">
            {shop.description}
          </p>
        </div>

        {/* Quick Stats Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-4 divide-x divide-gray-200 rounded-xl border border-gray-100 bg-gray-50 p-3 text-sm text-gray-700 sm:text-base">
          {/* Rating */}
          <div className="flex items-center gap-1.5 pl-2 font-semibold">
            <Star size={18} className="fill-yellow-400 text-yellow-400" />
            <span>{shop.rating}</span>
            <span className="text-gray-400  decoration-none  font-normal">
              ({shop.totalReviews}+)
            </span>
          </div>

          {/* Time */}
          <div className="flex items-center gap-1.5 pl-4">
            <Clock size={18} className="text-gray-400" />
            <span className="font-medium">{shop.deliveryTime}</span>
          </div>

          {/* Distance */}
          <div className="flex items-center gap-1.5 pl-4">
            <MapPin size={18} className="text-gray-400" />
            <span className="font-medium">{shop.distance}</span>
          </div>
        </div>

        {/* Address & Delivery Info Box */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-green-50/50 border border-green-100 p-4">
            <Info size={20} className="mt-0.5 shrink-0 text-green-600" />
            <div>
              {/* <h3 className="font-medium text-gray-900">Delivery: ₹{shop.deliveryFee}</h3> */}
              <p className="mt-0.5 text-sm text-green-700">
                🎉 Free Delivery 
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ShopHeader;