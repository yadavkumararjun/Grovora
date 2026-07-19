import {
  Star,
  MapPin,
  Bike,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
function ShopCard({ shop }) {
  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-100
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      {/* Shop Image */}
      <div className="overflow-hidden">
        <img
          src={shop.image}
          alt={shop.name}
          className="
            h-48
            w-full
            object-cover
            transition-transform
            duration-300
            hover:scale-105
          "
        />
      </div>

      {/* Content */}
      <div className="p-5">

        <h3 className="text-xl font-semibold text-gray-900">
          {shop.name}
        </h3>

        {/* Rating & Distance */}
        <div className="mt-3 flex items-center justify-between text-sm text-gray-600">

          <div className="flex items-center gap-1">
            <Star
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
            <span>{shop.rating}</span>
          </div>

          <div className="flex items-center gap-1">
            <MapPin size={16} className="text-green-600" />
            <span>{shop.distance}</span>
          </div>

        </div>

        {/* Status */}
        <div className="mt-4 flex items-center justify-between">

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            🟢 {shop.status}
          </span>

          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Bike size={16} />
            {shop.deliveryTime}
          </div>

        </div>

        {/* Button */}
        <Link
         to={`/shop/${shop.name}`}
          className="
            mt-6
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-green-600
            px-4
            py-3
            font-semibold
            text-white
            transition
            hover:bg-green-700
          "
        >
          Visit Shop
          <ArrowRight size={18} />
        </Link>

      </div>
    </div>
  );
}

export default ShopCard;