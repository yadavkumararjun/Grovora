function CategoryCard({ category }) {
  return (
    <div
      className="
        group
        cursor-pointer
        rounded-3xl
        border
        border-gray-100
        bg-white
        p-4
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-green-200
        hover:shadow-lg
      "
    >
      {/* Image */}
      <div
        className={`flex h-40 items-center justify-center rounded-2xl ${category.bgColor}`}
      >
        <img
          src={category.image}
          alt={category.name}
          className="
    h-24
    w-24
    object-contain
    transition-transform
    duration-300
    group-hover:scale-105

    sm:h-28
    sm:w-28

    md:h-32
    md:w-32

    lg:h-36
    lg:w-36
  "
        />
      </div>

      {/* Title */}
      <h3 className="mt-4 text-center text-base font-semibold text-gray-900">
        {category.name}
      </h3>

      {/* Subtitle */}
      <p className="mt-1 text-center text-sm text-gray-500">
        {category.subtitle}
      </p>
    </div>
  );
}

export default CategoryCard;
