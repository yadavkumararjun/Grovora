function DeliveryInfo() {
  return (
    <div className="mt-8 rounded-2xl bg-green-50 p-6">

      <div className="flex justify-between">
        <span className="text-gray-600">
          Order ID
        </span>

        <span className="font-semibold">
          #GRV10251
        </span>
      </div>

      <div className="mt-4 flex justify-between">
        <span className="text-gray-600">
          Estimated Delivery
        </span>

        <span className="font-semibold text-green-700">
          20–30 mins
        </span>
      </div>

      <div className="mt-4 flex justify-between">
        <span className="text-gray-600">
          Payment
        </span>

        <span className="font-semibold">
          Cash on Delivery
        </span>
      </div>

    </div>
  );
}

export default DeliveryInfo;