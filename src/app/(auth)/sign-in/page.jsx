"use client";
import { Suspense, useEffect, useRef } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/svg/Icons";
import ROUTES from "@/constants/routes";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import Image from "next/image";
import FormInput from "@/components/common/FormInput";
import { toast } from "react-toastify";
import { SIGNIN_FIELDS, SIGN_WITH } from "@/data/formData";

const SignInContent = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const toastShown = useRef(false);

  useEffect(() => {
    if (searchParams.get("auth_required") === "true" && !toastShown.current) {
      toastShown.current = true;
      toast.warn("Please sign in to access that page.", {
        toastId: "auth-required-toast",
      });
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const isRemember = watch("remember");

  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="container py-12 lg:py-20">
      <div className="w-full max-w-106 mx-auto bg-white shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)] border border-[#E9EAF0] rounded-sm">
        {/* Navigation Tabs */}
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

        {/* Form Content */}
        <div className="p-4.5 sm:p-6 sm:pt-5 pt-5">
          <form
            className="grid grid-cols-12 gap-4.5"
            onSubmit={handleSubmit(onSubmit)}
          >
            {SIGNIN_FIELDS.map((field) => (
              <div key={field.name} className="col-span-12">
                {field.name === "password" ? (
                  <>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={field.name}
                        className="text-sm font-normal text-gray-900"
                      >
                        {field.label}
                      </label>
                      <Link
                        href={ROUTES.FORGET_PASSWORD}
                        className="text-sm text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
                      >
                        Forget Password
                      </Link>
                    </div>
                    <FormInput
                      {...field}
                      label=""
                      register={register}
                      errors={errors}
                    />
                  </>
                ) : (
                  <FormInput {...field} register={register} errors={errors} />
                )}
              </div>
            ))}

            {/* Remember Me Checkbox */}
            <div className="col-span-12 mt-1">
              <div className="space-y-3">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("remember", {})}
                    className="hidden!"
                  />

                  {/* Custom checkbox */}
                  <div
                    className={`w-5.5 h-5.5 border shrink-0 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isRemember
                        ? "bg-[#FF6636] border-[#FF6636]"
                        : "bg-transparent border-[#CED1D9]"
                    }`}
                  >
                    {isRemember && (
                      <span className="text-white">
                        <CheckIcon />
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600">Remember me</p>
                </label>
                {errors.remember && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.remember.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-3 w-full mt-6 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] rounded-[3px] text-white text-base font-semibold duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] uppercase"
              >
                Sign In
                <ArrowRightIcon />
              </button>
            </div>
          </form>
          {/* seprator */}
          <div className="space-y-5 mt-6">
            <div className="after:border-[#E9EAF0] relative text-center after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
              <span className="bg-white text-sm text-gray-500 font-medium uppercase px-2 relative z-10">
                Sign in with
              </span>
            </div>
            <ul className="grid grid-cols-12 gap-4">
              {SIGN_WITH.map((item) => (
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

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignInContent />
    </Suspense>
  );
};

export default Page;
