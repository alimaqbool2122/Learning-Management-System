"use client";
import { useForm } from "react-hook-form";
import { validationRules } from "@/lib/validationRules ";
import FormInput from "../common/FormInput";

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
            {/* Current Password */}
            <FormInput
              label="Current Password"
              name="currentPassword"
              type="password"
              placeholder="Current Password"
              register={register}
              errors={errors}
              showPasswordToggle
              validation={validationRules.currentPassword}
              className="col-span-12"
            />
            {/* New Password */}
            <FormInput
              label="New Password"
              name="newPassword"
              type="password"
              placeholder="New Password"
              register={register}
              errors={errors}
              showPasswordToggle
              validation={validationRules.newPassword}
              className="col-span-12"
            />
            {/* Confirm new password */}
            <FormInput
              label="Confirm new password"
              name="confirmNewPassword"
              type="password"
              placeholder="Confirm new password"
              register={register}
              errors={errors}
              showPasswordToggle
              validation={{
                ...validationRules.confirmNewPassword,
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              }}
              className="col-span-12"
            />
          </div>
          {/* submit button */}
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
