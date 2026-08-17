"use client";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { useForm } from "react-hook-form";
import FormInput from "@/components/common/FormInput";
import { validationRules } from "@/lib/validationRules ";
import { RESET_PASSWORD_FIELDS } from "@/data/formData";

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
            Reset Password
          </h1>
          <p className="text-sm text-gray-600">
            Set your new password which must be 8 character
          </p>
        </div>

        <form
          className="grid grid-cols-12 gap-4.5"
          onSubmit={handleSubmit(onSubmit)}
        >
          {RESET_PASSWORD_FIELDS.map((field) => {
            const validation =
              field.name === "password_confirmation"
                ? {
                    ...validationRules.confirmPassword,
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  }
                : field.validation;

            return (
              <FormInput
                key={field.name}
                {...field}
                register={register}
                errors={errors}
                validation={validation}
                className="col-span-12"
              />
            );
          })}

          {/* Submit Button */}
          <button
            type="submit"
            className="col-span-12 flex items-center justify-center gap-3 w-full mt-1.5 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] rounded-[3px] text-white text-base font-semibold duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] uppercase"
          >
            Reset Password
            <ArrowRightIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

export default page;
