"use client";
import { ArrowRightIcon, CheckIcon } from "@/components/svg/Icons";
import ROUTES from "@/constants/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { assets } from "@/constants/assets";
import Image from "next/image";
import FormInput from "@/components/common/FormInput";
import { validationRules } from "@/lib/validationRules ";
const signWith = [
  {
    name: "Google",
    image: assets.Google,
  },
  {
    name: "Apple",
    image: assets.apple,
  },
];

const page = () => {
  const pathname = usePathname();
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
      <div className="w-full max-w-106 mx-auto bg-white shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] border border-[#E9EAF0] rounded-sm">
        <div className="flex items-center justify-center border-b border-[#E4E7E9]">
          <Link
            href={ROUTES.SIGN_IN}
            className={`text-xl font-semibold h-15 w-53 flex items-center justify-center ${
              pathname === ROUTES.SIGN_IN
                ? "text-gray-900 border-b-4 border-[#FA8232]"
                : "text-[#77878F]"
            }`}
          >
            Sign In
          </Link>
          <Link
            href={ROUTES.SIGN_UP}
            className={`text-xl font-semibold h-15 w-53 flex items-center justify-center ${
              pathname === ROUTES.SIGN_UP
                ? "text-gray-900 border-b-4 border-[#FA8232]"
                : "text-[#77878F]"
            }`}
          >
            Sign Up
          </Link>
        </div>
        <div className="p-4.5 sm:p-6 sm:pt-5 pt-5">
          <form
            className="grid grid-cols-12 gap-4.5"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* First Name */}
            <FormInput
              label="First Name"
              name="firstName"
              placeholder="First name..."
              register={register}
              errors={errors}
              validation={validationRules.firstName}
              className="col-span-12"
            />
            {/* Last Name */}
            <FormInput
              label="Last Name"
              name="lastName"
              placeholder="Last name..."
              register={register}
              errors={errors}
              validation={validationRules.lastName}
              className="col-span-12"
            />
            {/* username */}
            <FormInput
              label="Username"
              name="username"
              placeholder="Username..."
              register={register}
              errors={errors}
              validation={validationRules.userName}
              className="col-span-12"
            />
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
            {/* Password */}
            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="Create password"
              register={register}
              errors={errors}
              showPasswordToggle
              validation={validationRules.password}
              className="col-span-12"
            />
            {/* Confirm Password */}
            <FormInput
              label="Confirm Password"
              name="password_confirmation"
              type="password"
              placeholder="Confirm password"
              register={register}
              errors={errors}
              showPasswordToggle
              validation={{
                ...validationRules.confirmPassword,
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              }}
              className="col-span-12"
            />
            <div className="col-span-12 mt-1">
              <div className="space-y-3">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("terms", {
                      required: "Please agree to the terms and conditions",
                    })}
                    className="hidden!"
                  />

                  {/* Custom checkbox */}
                  <div
                    className={`w-5.5 h-5.5 border shrink-0 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      watch("terms")
                        ? "bg-[#FF6636] border-[#FF6636]"
                        : "bg-transparent border-[#CED1D9]"
                    }`}
                  >
                    {watch("terms") && (
                      <span className="text-white">
                        <CheckIcon />
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600">
                    I Agree with all of your{" "}
                    <Link
                      href={ROUTES.TERMS_AND_CONDITION}
                      className="text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
                    >
                      Terms & Conditions
                    </Link>
                  </p>
                </label>
                {errors.terms && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.terms.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-3 w-full mt-6 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] rounded-[3px] text-white text-base font-semibold uppercase duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
              >
                Create account
                <ArrowRightIcon />
              </button>
            </div>
          </form>
          {/* seprator */}
          <div className="space-y-5 mt-6">
            <div className="after:border-[#E9EAF0] relative text-center after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
              <span className="bg-white text-sm text-gray-500 font-medium uppercase px-2 relative z-10">
                Sign up with
              </span>
            </div>
            <ul className="grid grid-cols-12 gap-4">
              {signWith.map((item) => (
                <li className="col-span-6" key={item.name}>
                  <button className="group w-full flex items-center border border-[#E9EAF0] duration-300 ease-linear hover:border-[#4267B2]">
                    <div className="size-11 grid place-items-center border-r border-[#E9EAF0] duration-300 ease-linear group-hover:border-[#4267B2]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={20}
                        height={20}
                      />
                    </div>
                    <p className="flex-1 text-center text-sm text-gray-900">
                      {item.name}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
