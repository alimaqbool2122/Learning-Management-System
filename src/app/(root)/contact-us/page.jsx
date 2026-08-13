"use client";
import FormInput from "@/components/common/FormInput";
import SectionTitle from "@/components/common/SectionTitle";
import { EnvelopeIcon, PaperPlaneRightIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import { contactBanner, contactBranches, contactForm } from "@/data/contact-us";
import { validationRules } from "@/lib/validationRules ";
import Image from "next/image";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";

const Page = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="pt-19">
      <SectionTitle
        title="Contact"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Contact", href: ROUTES.CONTACT },
        ]}
      />
      {/* contact banner */}
      <div className="pt-8 container grid grid-cols-12 items-center gap-6">
        <div className="col-span-12 lg:col-span-4 lg:max-w-100 space-y-4">
          <h2 className="text-gray-900 font-semibold text-3xl md:text-4xl xl:text-[40px]">
            {contactBanner.title}
          </h2>
          <p className="text-gray-700 text-base">{contactBanner.description}</p>
          <Link
            href={ROUTES.SIGN_UP}
            className="inline-flex items-center gap-3 mt-3 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
          >
            <EnvelopeIcon />
            Copy Email
          </Link>
        </div>
        <div className="col-span-12 lg:col-span-8 mx-auto">
          <Image
            src={assets.contact_banner}
            alt="banner-image"
            width={760}
            height={540}
            priority
            className="object-contain"
          />
        </div>
      </div>
      {/* Branches */}
      <div className="border-t border-[#E9EAF0] py-10 xl:py-20">
        <div className="container space-y-10">
          <div className="space-y-4.5 text-center">
            <h2 className="text-gray-900 font-semibold text-3xl md:text-4xl">
              Our branches all over the world.
            </h2>
            <p className="text-base text-gray-700 lg:max-w-130 mx-auto">
              Phasellus sed quam eu eros faucibus cursus. Quisque mauris urna,
              imperdiet id leo quis, luctus auctor nisi.
            </p>
          </div>
          <ul className="grid grid-cols-12 gap-6">
            {contactBranches.map((item) => (
              <li
                key={item.id}
                className="relative col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
              >
                <div className="relative aspect-312/364 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.location}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
                <div className="absolute left-6 bottom-6 right-6 bg-white pt-5 pb-4 text-center space-y-2">
                  <span className="text-xs font-medium text-[#FF6636] uppercase">
                    {item.branch}
                  </span>
                  <h4 className="text-base text-gray-900 font-medium">
                    {item.location}
                  </h4>
                  <p className="text-sm text-gray-600 max-w-48 mx-auto">
                    {item.address}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* contact from */}
      <div className="bg-[#F5F7FA] py-10 xl:py-20 space-y-10">
        <h2 className="text-gray-900 font-semibold text-3xl md:text-4xl text-center">
          {contactForm.title}
        </h2>
        <div className="container">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 xl:col-span-6 xl:max-w-120 space-y-10">
              <p className="text-gray-900 text-base lg:text-xl">
                {contactForm.description}
              </p>
              <ul className="grid grid-cols-12 gap-6">
                {contactForm.form.map((item) => (
                  <li
                    key={item.label}
                    className="col-span-12 md:col-span-6 xl:col-span-12 bg-white p-4 sm:p-6 flex items-center gap-4.5"
                  >
                    <span
                      className={`w-17.5 h-17.5 grid place-items-center rounded-sm shrink-0 ${item.color} ${item.bg}`}
                    >
                      {item.icon}
                    </span>
                    <div>
                      <span className="text-sm font-medium text-[#FF6636] uppercase">
                        {item.label}
                      </span>
                      <p className="text-base text-gray-900 whitespace-pre-line">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-12 xl:col-span-6 xl:max-w-162 mx-auto">
              <form
                className="bg-white p-5 lg:p-10 space-y-6"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="space-y-3">
                  <h6 className="text-2xl text-gray-900">Get In touch</h6>
                  <p className="text-[#8C94A3] text-base">
                    Feel free contact with us, we love to make new partners &
                    friends
                  </p>
                </div>
                <div className="grid grid-cols-12 gap-4">
                  {/* First Name */}
                  <FormInput
                    label="First Name"
                    name="firstName"
                    placeholder="First name..."
                    register={register}
                    errors={errors}
                    validation={validationRules.firstName}
                    className="col-span-12 md:col-span-6"
                  />
                  {/* Last name */}
                  <FormInput
                    label="Last Name"
                    name="lastName"
                    placeholder="Last name..."
                    register={register}
                    errors={errors}
                    validation={validationRules.lastName}
                    className="col-span-12 md:col-span-6"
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
                  {/* Subject */}
                  <FormInput
                    label="Subject"
                    name="subject"
                    placeholder="Message Subject"
                    register={register}
                    errors={errors}
                    validation={validationRules.subject}
                    className="col-span-12"
                  />
                  {/* Message */}
                  <FormInput
                    label="Message"
                    name="message"
                    placeholder="Message Subject"
                    register={register}
                    errors={errors}
                    validation={validationRules.message}
                    className="col-span-12"
                    rows={3}
                    as="textarea"
                  />
                </div>
                {/* submit button */}
                <button
                  type="submit"
                  className="flex items-center gap-3 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
                >
                  Send Message
                  <PaperPlaneRightIcon />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* location */}
      <div className="">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.852744418017!2d-118.47978242482431!3d34.021990619328015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bb3056a299ef%3A0x94f425adda595d69!2s1702%20Olympic%20Blvd%2C%20Santa%20Monica%2C%20CA%2090404%2C%20USA!5e0!3m2!1sen!2s!4v1784094696520!5m2!1sen!2s"
          width="100%"
          height="424"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    </div>
  );
};

export default Page;
