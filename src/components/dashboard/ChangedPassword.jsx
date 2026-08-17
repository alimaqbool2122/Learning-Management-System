"use client";
import { useForm } from "react-hook-form";
import { validationRules } from "@/lib/validationRules ";
import FormInput from "../common/FormInput";
import { CHANGE_PASSWORD_FIELDS } from "@/data/formData";

const ChangedPassword = () => {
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
    <div className="container">
      <div className="space-y-6 sm:-mx-3">
        <h2 className="text-2xl font-semibold text-gray-900">
          Change password
        </h2>
        <form
          className="space-y-6 lg:max-w-147"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="grid grid-cols-12 gap-5">
            {CHANGE_PASSWORD_FIELDS.map((field) => {
              const validation =
                field.name === "confirmNewPassword"
                  ? {
                      ...validationRules.confirmNewPassword,
                      validate: (value) =>
                        value === watch("newPassword") ||
                        "Passwords do not match",
                    }
                  : field.validation;

              return (
                <FormInput
                  key={field.name}
                  {...field}
                  register={register}
                  errors={errors}
                  validation={validation}
                />
              );
            })}
          </div>

          {/* Submit button */}
          <button
            className="px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
            type="submit"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangedPassword;
