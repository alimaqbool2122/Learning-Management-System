"use client";
import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import ROUTES from "@/constants/routes";
import SectionTitle from "@/components/common/SectionTitle";
import Image from "next/image";
import Link from "next/link";
import { assets } from "@/constants/assets";
import {
  bannerData,
  becomeInstructor,
  HelpCenter,
  instructorRules,
  instructorTeam,
  success,
  testimonial,
} from "@/data/become-instructor";
import { aboutWhyChooseUs } from "@/data/about";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EnvelopeIcon,
  QuotesIcon,
} from "@/components/svg/Icons";
import TeacherSignUpModal from "@/components/instructor/TeacherSignUpModal";
import CustomSwiper from "@/components/common/CustomSwiper";

const BecomeInstructorContent = () => {
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const searchParams = useSearchParams();
  const [openTeacherModal, setOpenTeacherModal] = useState(false);

  useEffect(() => {
    if (searchParams.get("apply") === "true") {
      setTimeout(() => {
        setOpenTeacherModal(true);
      }, 1000);
    }
  }, [searchParams]);

  return (
    <div className="pt-19">
      <SectionTitle
        title="Become an Instructor"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Become an instructor", href: ROUTES.BECOME_AN_INSTRUCTOR },
        ]}
      />
      {/* instructor banner */}
      <div className="pt-8 lg:pt-0 container grid grid-cols-12 items-center gap-6">
        <div className="col-span-12 lg:col-span-6 lg:max-w-132 space-y-4">
          <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px]">
            {bannerData.title}
          </h2>
          <p className="text-gray-700 text-base">{bannerData.description}</p>
          <button
            onClick={() => setOpenTeacherModal(true)}
            className="mt-2 px-8 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
          >
            Become Instructor
          </button>
        </div>
        <div className="col-span-12 lg:col-span-6 mx-auto">
          <Image
            src={assets.carrer_banner}
            alt="banner-image"
            width={648}
            height={600}
            priority
            className="object-contain"
          />
        </div>
      </div>
      {/* why choose us */}
      <div className="bg-[#FFEEE8] py-10">
        <ul className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-4 xl:gap-y-0">
          {aboutWhyChooseUs.map((item) => (
            <li key={item.id} className="flex items-start gap-4">
              <div className="relative w-10 h-10 overflow-hidden">
                <Image src={item.icon} alt={item.title} fill sizes="40px" />
              </div>
              <div className="space-y-1">
                <h3 className="text-gray-900 text-[32px] font-semibold">
                  {item.count}
                </h3>
                <p className="text-sm text-gray-700 font-medium">
                  {item.title}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* why learning */}
      <div className="container py-12.5 xl:py-25">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-6">
            <div className="relative aspect-698/587 overflow-hidden">
              <Image
                src={assets.why_banner}
                alt="title"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:max-w-134 mx-auto space-y-8">
            <div className="space-y-5">
              <h2 className="text-gray-900 font-semibold xl:leading-12 text-[26px] md:text-4xl xl:text-[40px]">
                {instructorTeam.title}
              </h2>
              <p className="text-gray-700 text-base">
                {instructorTeam.description}
              </p>
            </div>
            <ul className="grid grid-cols-12 gap-6">
              {instructorTeam.instructorMembers.map((team) => (
                <li
                  key={team.id}
                  className="col-span-12 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start md:text-start text-center gap-3"
                >
                  <div className="size-9 bg-[#23BD33] text-white rounded-full grid place-items-center shrink-0">
                    {team.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-base font-medium text-gray-900">
                      {team.title}
                    </h4>
                    <p className="text-sm text-gray-600">{team.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* become instructor */}
      <div className="bg-[#F5F7FA] py-10 xl:py-20">
        <div className="container space-y-10">
          <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px] text-center max-w-129 xl:leading-12 mx-auto">
            {becomeInstructor.title}
          </h2>
          <ul className="grid grid-cols-12 gap-6">
            {becomeInstructor.instructorSteps.map((step) => (
              <li
                key={step.id}
                className="col-span-12 md:col-span-6 lg:col-span-4 2xl:col-span-3 bg-white p-6 space-y-6 flex flex-col text-center items-center justify-center"
              >
                <div
                  className={`size-20 grid place-items-center ${step.bg} ${step.color}`}
                >
                  {step.icons}
                </div>
                <div className="space-y-3">
                  <h4 className="text-[17px] font-medium text-gray-900 line-clamp-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* become instructor */}
      <div className="container py-10 xl:py-20">
        <div className="grid grid-cols-12 items-center gap-6">
          <div className="col-span-12 lg:col-span-6 lg:max-w-134 space-y-6">
            <h2 className="text-gray-900 font-semibold xl:leading-12 text-[26px] md:text-4xl xl:text-[40px]">
              {instructorRules.title}
            </h2>
            <p className="text-[16.5px] text-gray-600">
              {instructorRules.description}
            </p>
            <ul className="space-y-3">
              {instructorRules.rules.map((roles) => (
                <li key={roles.id} className="flex items-center gap-2">
                  <div className="size-1 bg-gray-900 rounded-full shrink-0" />
                  <p className="text-[15.5px] text-gray-900">{roles.title}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="relative aspect-648/648 overflow-hidden">
              <Image
                src={assets.roles_banner}
                alt="banner-image"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Help Center */}
      <div className="bg-[#FFEEE8] py-10 xl:py-20">
        <div className="container">
          <div className="grid grid-cols-12 items-center gap-6">
            <div className="col-span-12 lg:col-span-6">
              <div className="relative aspect-648/648 overflow-hidden">
                <Image
                  src={assets.help_banner}
                  alt="banner-image"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:max-w-132 ml-auto space-y-8">
              <div className="space-y-6">
                <h2 className="text-gray-900 font-semibold xl:leading-12 text-[26px] md:text-4xl xl:text-[40px]">
                  {HelpCenter.title}
                </h2>
                <p className="text-[16.5px] text-gray-600">
                  {HelpCenter.description}
                </p>
              </div>
              <ul className="space-y-3">
                {HelpCenter.helpInstruction.map((help) => (
                  <li key={help.id} className="flex items-center gap-2">
                    <span className="text-[#FF6636]">{help.icons}</span>
                    <p className="text-sm text-gray-900">{help.title}</p>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4">
                <div className="size-14 bg-white text-[#FF6636] rounded-full grid place-items-center">
                  <EnvelopeIcon />
                </div>
                <div className="space-y-1">
                  <span className="block text-xs font-medium text-gray-500 uppercase">
                    Email us, anytime anywhere
                  </span>
                  <Link
                    href={`mailto:help.eduguard@gamil.com`}
                    className="text-lg font-medium text-gray-900 duration-300 ease-linear hover:text-[#FF6636]"
                  >
                    help.eduguard@gamil.com
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* success story */}
      <div className="container py-10 xl:py-20">
        <div className="grid grid-cols-12 items-center gap-6">
          <div className="col-span-12 lg:col-span-6 lg:max-w-132 space-y-8">
            <div className="space-y-6">
              <h2 className="text-gray-900 font-semibold xl:leading-12 text-[26px] md:text-4xl xl:text-[40px]">
                {success.title}
              </h2>
              <p className="text-base md:text-[19px] text-gray-600">
                {success.description}
              </p>
            </div>
            {/* testimonial */}
            <CustomSwiper
              items={testimonial}
              className="popular-tools"
              prevBtnRef={prevBtnRef}
              nextBtnRef={nextBtnRef}
              slidesPerView={1}
              autoplay={true}
              breakpoints={{
                576: { slidesPerView: 1, spaceBetween: 20 },
                768: { slidesPerView: 1, spaceBetween: 24 },
              }}
              renderItem={(slide) => (
                <div className="bg-[#FFEEE8] p-5 xl:p-8 space-y-5">
                  <span className="text-[#FF6636]">
                    <QuotesIcon />
                  </span>
                  <p className="text-base text-gray-900">{slide.title}</p>
                </div>
              )}
            />
            <div className="flex items-center gap-3">
              <button
                onClick={() => prevBtnRef.current?.()}
                className="size-12 grid place-items-center bg-[#F5F7FA] text-gray-900 duration-300 ease-linear hover:bg-[#FF6636] hover:text-white hover:shadow-[0px_6px_20px_0px_rgba(204,82,43,0.5)]"
              >
                <ArrowLeftIcon />
              </button>
              <button
                onClick={() => nextBtnRef.current?.()}
                className="size-12 grid place-items-center bg-[#F5F7FA] text-gray-900 duration-300 ease-linear hover:bg-[#FF6636] hover:text-white hover:shadow-[0px_6px_20px_0px_rgba(204,82,43,0.5)]"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="relative aspect-948/984 overflow-hidden">
              <Image
                src={assets.success_banner}
                alt="banner-image"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* teacher sign up modal */}
      <TeacherSignUpModal
        openTeacherModal={openTeacherModal}
        setOpenTeacherModal={setOpenTeacherModal}
      />
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BecomeInstructorContent />
    </Suspense>
  );
};

export default Page;
