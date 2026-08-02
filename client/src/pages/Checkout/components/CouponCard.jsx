import { TicketPercent, ChevronRight } from "lucide-react";

function CouponCard() {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <button className="flex w-full items-center justify-between rounded-2xl border border-dashed border-green-300 bg-green-50 p-4 transition hover:bg-green-100">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <TicketPercent
              size={22}
              className="text-green-700"
            />
          </div>

          <div className="text-left">
            <h2 className="font-semibold text-gray-900">
              Apply Coupon
            </h2>

            <p className="text-sm text-gray-500">
              Save more on this order
            </p>
          </div>
        </div>

        <ChevronRight
          size={20}
          className="text-gray-400"
        />
      </button>
    </section>
  );
}

export default CouponCard;