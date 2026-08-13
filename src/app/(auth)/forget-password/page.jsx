"use client";
import FormInput from "@/components/common/FormInput";
import { ArrowRightIcon } from "@/components/svg/Icons";
import ROUTES from "@/constants/routes";
import { validationRules } from "@/lib/validationRules ";
import Link from "next/link";
import { useForm } from "react-hook-form";

const page = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="container py-12 lg:py-20">
      <div className="w-full max-w-106 mx-auto p-4.5 sm:p-6 sm:pt-5 pt-5 bg-white shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] border border-[#E9EAF0] rounded-sm space-y-5">
        <div className="text-center space-y-3">
          <h1 className="text-gray-900 text-xl font-semibold">
            Forget Password
          </h1>
          <p className="text-sm text-gray-600">
            Enter the email address or mobile phone number associated with your
            E-tutor account.
          </p>
        </div>
        <form
          className="grid grid-cols-12 gap-4.5"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Email */}
          <FormInput
            label="Email"
            name="email"
            placeholder="Email address"
            register={register}
            errors={errors}
            validation={validationRules.email}
            className="col-span-12"
          />
          <button
            type="submit"
            className="col-span-12 flex items-center justify-center gap-3 w-full mt-1.5 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] rounded-[3px] text-white text-base font-semibold duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] uppercase"
          >
            Send Code
            <ArrowRightIcon />
          </button>
        </form>
        {/* alreday account */}
        <div className="space-y-2 border-b border-[#E9EAF0] pb-6 pt-1">
          <p className="text-sm text-gray-600">
            Already have account?{" "}
            <Link
              href={ROUTES.SIGN_IN}
              className="text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
            >
              Sign In
            </Link>
          </p>
          <p className="text-sm text-gray-600">
            Don’t have account?{" "}
            <Link
              href={ROUTES.SIGN_UP}
              className="text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
            >
              Sign Up
            </Link>
          </p>
        </div>
        {/* help service */}
        <p className="text-sm text-gray-600">
          You may contact{" "}
          <Link
            href={ROUTES.TERMS_AND_CONDITION}
            className="text-[#FF6636] font-medium duration-300 ease-linear hover:text-[#564FFD]"
          >
            Customer Service
          </Link>{" "}
          for help restoring access to your account.
        </p>
      </div>
    </div>
  );
};

export default page;
