import { CheckCircle2 } from "lucide-react";

function SuccessAnimation() {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-green-100">
        <CheckCircle2
          size={64}
          className="text-green-600"
        />
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-900">
        Order Placed!
      </h1>

      <p className="mt-3 text-gray-500">
        Thank you for shopping with Grovora.
      </p>

    </div>
  );
}

export default SuccessAnimation;