import FEATURES from "../../../data/home/features";
import FeatureCard from "./FeatureCard";

function WhyChooseSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl -mt-10 px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            Why Grovora?
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Why Choose Grovora
          </h2>

          <p className="mt-5 text-lg text-gray-600">
            We connect you with trusted local vendors, ensuring fresh groceries,
            fast delivery, and affordable prices—all from shops near your home.
          </p>

        </div>

        {/* Cards */}
        <div
          className="
            grid
            gap-6

            grid-cols-1

            sm:grid-cols-2

            lg:grid-cols-4
          "
        >
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseSection;