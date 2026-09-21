"use client";
import { useState, useRef, Suspense } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { useForm } from "react-hook-form";

const OtpVerificationContent = () => {
  const router = useRouter();
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const inputRefs = useRef([]);
  const [email, setEmail] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
    if (pastedData.some(isNaN)) return;

    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      newOtp[index] = char;
    });
    setOtp(newOtp);

    // Focus last filled input
    const lastFilledIndex = pastedData.length - 1;
    if (lastFilledIndex < 6 && lastFilledIndex >= 0) {
      inputRefs.current[lastFilledIndex].focus();
    }
  };
  // resend otp
  const handleResend = async () => {
    if (!email) {
      toast.error("Email is missing. Please try again.");
      return;
    }
    const data = {
      email,
    };
    try {
      const response = await resendOtp(data).unwrap();
      toast.success(response?.message);
      setTimeLeft(60);
    } catch (err) {
      toast.error(err?.data?.message || "OTP resend failed");
    }
  };
  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="container py-12 lg:py-20">
      <div className="w-full max-w-106 mx-auto p-4.5 sm:p-6 sm:pt-5 pt-5 bg-white shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] border border-[#E9EAF0] rounded-sm space-y-6">
        <div className="text-center space-y-3">
          <h1 className="text-gray-900 text-xl font-semibold">
            Verify Your Email Address
          </h1>
          <div className="space-y-1">
            <p className="text-sm text-gray-600">
              Enter your 6 digit OTP which send to your email
            </p>
            <p className="text-sm text-[#564FFD] font-medium">
              alimaqbool2122@gmail.com
            </p>
            <p className="text-sm text-gray-600">
              code will expire in <b>60 seconds</b>
            </p>
          </div>
        </div>
        <form
          className="grid grid-cols-12 gap-4.5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="col-span-12">
            <div className="flex items-center justify-between pb-2">
              <label className="text-sm font-normal leading-5 text-gray-900">
                Verification Code
              </label>
              <button
                type="button"
                onClick={handleResend}
                disabled={timeLeft > 0}
                className={`text-sm font-medium leading-5 ${
                  timeLeft > 0
                    ? "text-gray-700 cursor-not-allowed"
                    : "text-[#564FFD] cursor-pointer duration-300 ease-linear hover:text-[#FF6636]"
                }`}
              >
                {timeLeft > 0 ? `Resend Code (${timeLeft}s)` : "Resend Code"}
              </button>
            </div>
            <div className="flex items-center gap-3 mt-2 justify-center sm:justify-start">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  name="otp"
                  maxLength="1"
                  className="w-12 h-12 flex items-center justify-center text-center rounded-xs border border-[#E9EAF0] outline-0 text-gray-900 text-xl font-semibold focus:border-[#FF6636]"
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                />
              ))}
            </div>
            {otp.join("").length > 0 && otp.join("").length < 6 && (
              <p className="text-red-500 text-sm mt-1">
                Please enter all 6 digits
              </p>
            )}
          </div>
          {/* submit button */}
          <button
            type="submit"
            className="col-span-12 flex items-center justify-center gap-3 w-full mt-1.5 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] rounded-[3px] text-white text-base font-semibold duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] uppercase"
          >
            Verify Email address
            <ArrowRightIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OtpVerificationContent />
    </Suspense>
  );
};

export default page;
