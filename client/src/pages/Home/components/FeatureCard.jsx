function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div
      className="
        group
        rounded-3xl
        border
        border-gray-100
        bg-white
        p-6
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-green-200
        hover:shadow-xl
      "
    >
      {/* Icon */}
      <div
        className={`
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          ${feature.bgColor}
          transition-transform
          duration-300
          group-hover:scale-110
        `}
      >
        <Icon className={`h-8 w-8 ${feature.iconColor}`} />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-xl font-bold text-gray-900">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="mt-3 leading-7 text-gray-600">
        {feature.description}
      </p>
    </div>
  );
}

export default FeatureCard;