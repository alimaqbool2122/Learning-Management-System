"use client";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { CheckIcon, CrossIcon, UploadSimpleIcon } from "@/components/svg/Icons";
import { PhoneInput } from "@/components/reui/phone-input";
import SearchableSelect from "@/components/common/SearchableSelect";
import { countries } from "@/data/become-instructor";
// position
const positions = [
  "Arabic Teacher",
  "Physics Teacher",
  "Chemistry Teacher",
  "Biology Teacher",
  "Mathematics Teacher",
];

const TeacherSignUpModal = ({ openTeacherModal, setOpenTeacherModal }) => {
  const [selectedValues, setSelectedValues] = useState({
    position: "",
    country: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const selectedResume = watch("resume");
  const selectedProfilePicture = watch("profilePicture");
  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };
  return (
    <Dialog open={openTeacherModal} onOpenChange={setOpenTeacherModal}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[calc(100%-4rem)] lg:max-w-175"
      >
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-5 shadow-[inset_0px_-1px_0px_0px_#E9EAF0]">
          <h2 className="text-base text-gray-900 font-medium">Apply Now</h2>
          <DialogClose className="text-gray-500 cursor-pointer">
            <CrossIcon width={24} height={24} />
          </DialogClose>
        </div>

        {/* Body */}
        <div className="p-5 max-h-[75vh] overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-12 gap-4"
            >
              {/* First Name */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="firstName"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("firstName", {
                    required: "First Name is required",
                    minLength: {
                      value: 3,
                      message: "First Name must be at least 3 characters",
                    },
                  })}
                  placeholder="First name..."
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              {/* Last Name */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="lastName"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Last name
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("lastName", {
                    required: "Last Name is required",
                    minLength: {
                      value: 3,
                      message: "Last Name must be at least 3 characters",
                    },
                  })}
                  placeholder="Last name..."
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
              {/* Email */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="email"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Email
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address including @",
                    },
                  })}
                  placeholder="Email Address"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              {/* Phone Number */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="phoneNumber"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Phone number
                </label>

                <PhoneInput
                  placeholder="Enter phone number"
                  className="mt-1.5 h-11 border border-[#E9EAF0] shadow-none [&_*[data-slot=combobox-trigger]]:border-[#E9EAF0] [&_*[data-slot=combobox-trigger]]:shadow-none [&_*[data-slot=combobox-trigger]]:h-11 [&_*[data-slot=combobox-trigger]]:rounded-none [&_*[data-slot=combobox-trigger]]:focus-visible:ring-0 [&_*[data-slot=combobox-trigger]]:focus-visible:ring-offset-0 [&_*[data-slot=combobox-trigger]]:focus-visible:outline-none [&_input]:h-11 [&_input]:text-base [&_input]:text-gray-500 [&_input]:placeholder:text-sm [&_input]:shadow-none [&_input]:border-[#E9EAF0] [&_input]:outline-[#FF6636] [&_input]:rounded-none [&_input]:ring-0 [&_input]:focus-visible:ring-0 [&_input]:focus-visible:ring-offset-0"
                  value={watch("phoneNumber") || ""}
                  onChange={(val) =>
                    setValue("phoneNumber", val, { shouldValidate: true })
                  }
                />
                <input
                  type="hidden"
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                    minLength: {
                      value: 8,
                      message: "Phone Number must be at least 8 digits",
                    },
                  })}
                />

                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
              {/* Teaching Experience */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="teachingExperience"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Teaching Experience
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("teachingExperience", {
                    required: "Teaching Experience is required",
                    pattern: {
                      value: /^[0-9]+\s*(Years|Year)$/i,
                      message: "Experience must be like '3 Years'",
                    },
                    minLength: {
                      value: 1,
                      message: "Teaching Experience must be at least 1 digit",
                    },
                    maxLength: {
                      value: 10,
                      message:
                        "Teaching Experience cannot exceed 10 characters",
                    },
                  })}
                  placeholder="3 Years"
                />
                {errors.teachingExperience && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.teachingExperience.message}
                  </p>
                )}
              </div>
              {/* Language */}
              <div className="col-span-12 md:col-span-6">
                <label className="text-sm font-normal text-gray-900 capitalize">
                  Fluency in Language
                </label>
                <div className="flex items-center gap-6 mt-1.5 h-11">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      value="Arabic"
                      {...register("languages", {
                        required: "Please select at least one language",
                      })}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 border shrink-0 flex items-center justify-center transition-all duration-200 ${
                        Array.isArray(watch("languages")) &&
                        watch("languages").includes("Arabic")
                          ? "bg-[#FF6636] border-[#FF6636]"
                          : "bg-white border-[#E9EAF0]"
                      }`}
                    >
                      {Array.isArray(watch("languages")) &&
                        watch("languages").includes("Arabic") && (
                          <span className="text-white">
                            <CheckIcon width={12} height={12} />
                          </span>
                        )}
                    </div>
                    <span className="text-sm font-normal text-gray-700">
                      Arabic
                    </span>
                  </label>

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      value="English"
                      {...register("languages", {
                        required: "Please select at least one language",
                      })}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 border shrink-0 flex items-center justify-center transition-all duration-200 ${
                        Array.isArray(watch("languages")) &&
                        watch("languages").includes("English")
                          ? "bg-[#FF6636] border-[#FF6636]"
                          : "bg-white border-[#E9EAF0]"
                      }`}
                    >
                      {Array.isArray(watch("languages")) &&
                        watch("languages").includes("English") && (
                          <span className="text-white">
                            <CheckIcon width={12} height={12} />
                          </span>
                        )}
                    </div>
                    <span className="text-sm font-normal text-gray-700">
                      English
                    </span>
                  </label>
                </div>
                {errors.languages && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.languages.message}
                  </p>
                )}
              </div>
              {/* online experience */}
              <div className="col-span-12 md:col-span-6">
                <label className="text-sm font-normal text-gray-900 capitalize">
                  Online Teaching Experience
                </label>
                <div className="flex items-center gap-6 mt-1.5 h-11">
                  {/* Yes */}
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="radio"
                      value="Yes"
                      {...register("onlineTeachingExperience", {
                        required: "Please select an option",
                      })}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200 ${
                        watch("onlineTeachingExperience") === "Yes"
                          ? "border-[#FF6636]"
                          : "border-[#E9EAF0]"
                      }`}
                    >
                      {watch("onlineTeachingExperience") === "Yes" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF6636]" />
                      )}
                    </div>
                    <span className="text-sm font-normal text-gray-700">
                      Yes
                    </span>
                  </label>

                  {/* No */}
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="radio"
                      value="No"
                      {...register("onlineTeachingExperience", {
                        required: "Please select an option",
                      })}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200 ${
                        watch("onlineTeachingExperience") === "No"
                          ? "border-[#FF6636]"
                          : "border-[#E9EAF0]"
                      }`}
                    >
                      {watch("onlineTeachingExperience") === "No" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF6636]" />
                      )}
                    </div>
                    <span className="text-sm font-normal text-gray-700">
                      No
                    </span>
                  </label>
                </div>
                {errors.onlineTeachingExperience && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.onlineTeachingExperience.message}
                  </p>
                )}
              </div>
              {/* Availability */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="availability"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Availability (How many hours/week)
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("availability", {
                    required: "Availability is required",
                    pattern: {
                      value: /^[0-9]+\s*(Hours|Hour)$/i,
                      message: "Availability must be like '10 Hours'",
                    },
                    minLength: {
                      value: 1,
                      message: "Availability must be at least 1 digit",
                    },
                    maxLength: {
                      value: 10,
                      message: "Availability cannot exceed 10 characters",
                    },
                  })}
                  placeholder="10 Hours/week"
                />
                {errors.availability && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.availability.message}
                  </p>
                )}
              </div>
              {/* Expected Class Time */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="expectedClassTime"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Expected Class Time
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("expectedClassTime", {
                    required: "Expected Class Time is required",
                    minLength: {
                      value: 3,
                      message: "Class Time must be at least 3 characters",
                    },
                  })}
                  placeholder="6:00 PM - 8:00 PM"
                />
                {errors.expectedClassTime && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.expectedClassTime.message}
                  </p>
                )}
              </div>
              {/* Applying For */}
              <div className="col-span-12 md:col-span-6">
                <SearchableSelect
                  label="Position Applying For"
                  name="position_applying_for"
                  options={positions}
                  value={selectedValues.position}
                  onChange={(val) => {
                    setSelectedValues((prev) => ({ ...prev, position: val }));
                    setValue("position_applying_for", val, {
                      shouldValidate: true,
                    });
                  }}
                  placeholder="Select Position Applying For"
                  searchPlaceholder="Search position..."
                  emptyMessage="No positions found"
                  error={errors.position_applying_for}
                  register={register}
                  requiredRule="Position is required"
                />
              </div>
              {/* City */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="city"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  City
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("city", {
                    required: "City is required",
                    minLength: {
                      value: 3,
                      message: "City must be at least 3 characters",
                    },
                  })}
                  placeholder="City"
                />
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.city.message}
                  </p>
                )}
              </div>
              {/* State/Region */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="stateRegion"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  State/Region
                </label>
                <input
                  type="text"
                  className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]"
                  {...register("stateRegion", {
                    required: "State/Region is required",
                    minLength: {
                      value: 3,
                      message: "State/Region must be at least 3 characters",
                    },
                  })}
                  placeholder="State/Region"
                />
                {errors.stateRegion && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.stateRegion.message}
                  </p>
                )}
              </div>
              {/* Country */}
              <div className="col-span-12 md:col-span-6">
                <SearchableSelect
                  label="Country"
                  name="country"
                  options={countries}
                  value={selectedValues.country}
                  onChange={(val) => {
                    setSelectedValues((prev) => ({ ...prev, country: val }));
                    setValue("country", val, {
                      shouldValidate: true,
                    });
                  }}
                  placeholder="Select Country"
                  searchPlaceholder="Search country..."
                  emptyMessage="No countries found"
                  error={errors.country}
                  register={register}
                  requiredRule="Country is required"
                />
              </div>
              {/* Resume */}
              <div className="col-span-12 md:col-span-6">
                <label
                  htmlFor="resume"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Upload Resume
                </label>
                <div className="relative mt-1.5">
                  <input
                    type="file"
                    id="resume"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    {...register("resume", {
                      required: "Resume is required",
                    })}
                  />
                  <label
                    htmlFor="resume"
                    className="flex items-center justify-between w-full h-11 px-4 border border-[#E9EAF0] text-sm text-gray-500 cursor-pointer"
                  >
                    <span className="truncate">
                      {selectedResume?.[0]?.name || "Upload Resume"}
                    </span>
                    <span className="text-[#FF6636]">
                      <UploadSimpleIcon />
                    </span>
                  </label>
                </div>
                {errors.resume && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.resume.message}
                  </p>
                )}
              </div>
              {/* Profile Picture */}
              <div className="col-span-12">
                <label
                  htmlFor="profilePicture"
                  className="text-sm font-normal text-gray-900 capitalize"
                >
                  Profile Picture
                </label>
                <div className="relative mt-1.5">
                  <input
                    type="file"
                    id="profilePicture"
                    accept=".jpg,.png,.jpeg"
                    className="hidden"
                    {...register("profilePicture", {
                      required: "Profile Picture is required",
                    })}
                  />
                  <label
                    htmlFor="profilePicture"
                    className="flex items-center justify-between w-full h-11 px-4 border border-[#E9EAF0] text-sm text-gray-500 cursor-pointer"
                  >
                    <span className="truncate">
                      {selectedProfilePicture?.[0]?.name ||
                        "Upload Profile Picture"}
                    </span>
                    <span className="text-[#FF6636]">
                      <UploadSimpleIcon />
                    </span>
                  </label>
                </div>
                {errors.profilePicture && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.profilePicture.message}
                  </p>
                )}
              </div>
              {/* submit button */}
              <div className="col-span-12">
                <button
                  type="submit"
                  className="w-full mt-3 px-8 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherSignUpModal;
