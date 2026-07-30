import { ShieldCheck } from "lucide-react";

function OtpHeader({ phone }) {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <ShieldCheck
          size={36}
          className="text-green-600"
        />
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-900">
        Verify Mobile Number
      </h1>

      <p className="mt-3 text-gray-500">
        We've sent a 6-digit OTP to
      </p>

      <p className="mt-1 text-lg font-semibold text-gray-800">
        +91 {phone}
      </p>

    </div>
  );
}

export default OtpHeader;