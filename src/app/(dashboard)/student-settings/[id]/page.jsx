"use client";
import { useState } from "react";
import { UploadSimpleIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import Image from "next/image";
import { useForm } from "react-hook-form";
import ChangedPassword from "@/components/dashboard/ChangedPassword";
import FormInput from "@/components/common/FormInput";
import { validationRules } from "@/lib/validationRules ";

const AccountSettingsPage = () => {
  const [profileImage, setProfileImage] = useState(assets.Instructor_4);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const titleValue = watch("tittle") || "";

  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  return (
    <div className="pb-12 lg:pb-20">
      <div className="container">
        <div className="space-y-10 sm:-mx-3">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Account settings
            </h2>
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 h-fit xl:col-span-4 lg:max-w-92 lg:mr-auto border border-[#E9EAF0] p-4 lg:p-11 space-y-5.5">
                <label
                  htmlFor="upload-photo"
                  className="relative block w-70 h-70 overflow-hidden group cursor-pointer mx-auto"
                >
                  <Image
                    src={profileImage}
                    alt="instructor"
                    fill
                    className="object-cover"
                  />
                  <input
                    type="file"
                    id="upload-photo"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <div className="absolute left-0 right-0 bottom-0 bg-black/60 p-3 text-white flex items-center justify-center gap-2 transition-all duration-300 ease-in-out translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
                    <UploadSimpleIcon />
                    <p className="text-sm font-medium text-white">
                      Upload Photo
                    </p>
                  </div>
                </label>
                <p className="text-sm text-gray-600 text-center">
                  Image size should be under 1MB and image ratio needs to be 1:1
                </p>
              </div>
              <div className="col-span-12 xl:col-span-8">
                <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-12 gap-5">
                    {/* First Name */}
                    <FormInput
                      label="First Name"
                      name="firstName"
                      placeholder="First name..."
                      register={register}
                      errors={errors}
                      validation={validationRules.firstName}
                      className="col-span-12 lg:col-span-6"
                    />
                    {/* Last Name */}
                    <FormInput
                      label="Last Name"
                      name="lastName"
                      placeholder="Last name..."
                      register={register}
                      errors={errors}
                      validation={validationRules.lastName}
                      className="col-span-12 lg:col-span-6"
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
                    {/* Tittle */}
                    <div className="relative col-span-12">
                      <label
                        htmlFor="tittle"
                        className="text-sm font-normal text-gray-900"
                      >
                        Tittle
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          maxLength={50}
                          className="w-full h-11 text-base px-4 pr-16 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                          {...register("tittle", validationRules.tittle)}
                          placeholder="Your tittle, proffesion or small biography"
                        />
                        <p className="absolute top-[58%] right-3 -translate-y-1/2 text-sm text-gray-700 pointer-events-none">
                          {titleValue.length}/50
                        </p>
                      </div>
                      {errors.tittle && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.tittle.message}
                        </p>
                      )}
                    </div>
                  </div>
                  {/* submit button */}
                  <button
                    className="px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
                    type="submit"
                  >
                    Save changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* divider */}
      <div className="border-t border-[#E9EAF0] mt-10 pb-10"></div>
      {/* changed password */}
      <ChangedPassword />
    </div>
  );
};

export default AccountSettingsPage;
