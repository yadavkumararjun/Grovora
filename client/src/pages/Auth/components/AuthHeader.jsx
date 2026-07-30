import { ShoppingBasket } from "lucide-react";

function AuthHeader() {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <ShoppingBasket size={36} className="text-green-600" />
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-900">
        Welcome to Grovora
      </h1>

      <p className="mt-3 text-gray-500">
        Fresh groceries delivered to your doorstep.
      </p>
    </div>
  );
}

export default AuthHeader;