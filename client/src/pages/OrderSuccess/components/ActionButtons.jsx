import { useNavigate } from "react-router-dom";

function ActionButtons() {
  const navigate = useNavigate();

  return (
    <div className="mt-8 space-y-3">

      <button
        onClick={() => navigate("/" , {replace:true})}
        className="w-full rounded-2xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        Continue Shopping
      </button>

      <button
        disabled
        className="w-full rounded-2xl border border-gray-300 py-3 font-semibold text-gray-400"
      >
        View Orders (Coming Soon)
      </button>

    </div>
  );
}

export default ActionButtons;