"use client";
import CustomSwiper from "@/components/common/CustomSwiper";
import SectionTitle from "@/components/common/SectionTitle";
import TrustedCompanies from "@/components/home/TrustedCompanies";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import {
  aboutBanner,
  aboutWhyChooseUs,
  aboutMission,
  aboutGallery,
  aboutTestimonial,
} from "@/data/about";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  return (
    <div className="pt-19">
      <SectionTitle
        title="About"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "About", href: ROUTES.ABOUT },
        ]}
      />
      {/* About banner */}
      <div className="border-b border-[#E9EAF0] py-10 xl:py-20">
        <div className="container">
          <div className="grid grid-cols-12 items-center gap-6 xl:gap-0">
            <div className="col-span-12 lg:col-span-6 lg:max-w-132">
              <span className="text-4xl lg:text-[80px] text-[#E9EAF0] leading-[1.1] font-semibold mb-1.5 block">
                {aboutBanner.subTitle}
              </span>
              <h1 className="text-2xl xl:text-5xl xl:leading-14 text-gray-900 font-semibold">
                {aboutBanner.title}
              </h1>
              <p className="text-base xl:text-lg text-[#6E7485] mt-4">
                {aboutBanner.description}
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="relative aspect-672/500 overflow-hidden">
                <Image
                  src={assets.about_banner}
                  alt="about-banner"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* trusted companies */}
      <TrustedCompanies />
      {/* why choose us */}
      <ul className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-4 xl:gap-y-0 pb-10 sm:pb-20">
        {aboutWhyChooseUs.map((item) => (
          <li key={item.id} className="flex items-start gap-4">
            <div className="relative w-10 h-10 overflow-hidden">
              <Image src={item.icon} alt={item.title} fill sizes="40px" />
            </div>
            <div className="space-y-1">
              <h3 className="text-gray-900 text-[32px] font-semibold">
                {item.count}
              </h3>
              <p className="text-sm text-gray-700 font-medium">{item.title}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* mission */}
      <div className="bg-[#FFEEE8]">
        <div className="container grid grid-cols-12 gap-6 lg:gap-0 items-center">
          <div className="col-span-12 lg:col-span-6 lg:order-2 lg:max-w-138 mt-12 lg:mt-0 ml-auto">
            <span className="text-base font-medium text-[#FF6636] mb-2 block">
              {aboutMission.subTitle}
            </span>
            <h2 className="text-2xl xl:text-[40px] xl:leading-12 text-gray-900 font-semibold">
              {aboutMission.title}
            </h2>
            <p className="text-base text-[#4E5566] mt-5">
              {aboutMission.description}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:order-1">
            <Image
              src={assets.misson_banner}
              alt={aboutMission.title}
              width={648}
              height={436}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
      {/* gallery */}
      <div className="bg-[#F5F7FA] py-10 xl:py-20">
        <div className="container grid grid-cols-12 gap-7 lg:gap-0 items-center">
          <div className="col-span-12 lg:col-span-5 lg:max-w-110">
            <span className="text-base font-medium text-[#FF6636] mb-2 block">
              {aboutGallery.subTitle}
            </span>
            <h2 className="text-2xl xl:text-[40px] xl:leading-12 text-gray-900 font-semibold">
              {aboutGallery.title}
            </h2>
            <p className="text-base text-[#4E5566] mt-5">
              {aboutGallery.description}
            </p>
            <Link
              href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
              className="inline-flex items-center gap-3 px-6 py-3.5 mt-6 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
            >
              Join our team
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-934/564 overflow-hidden">
              <Image
                src={assets.Gallery}
                alt={aboutGallery.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial */}
      <div className="container py-10 xl:py-20">
        <CustomSwiper
          items={aboutTestimonial}
          className="testimonial-swiper"
          slidesPerView={1}
          autoplay={true}
          breakpoints={{
            576: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1280: { slidesPerView: 3, spaceBetween: 24 },
          }}
          renderItem={(slide) => (
            <div className="flex flex-col justify-between h-full gap-8">
              <div className="relative bg-[#F5F7FA] p-6 flex flex-col flex-1 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-16 after:border-transparent after:border-t-[#F5F7FA]">
                <Image
                  src={assets.double_quotes}
                  alt="double_quotes"
                  width={48}
                  height={48}
                />
                <p className="text-base text-gray-900 text-center line-clamp-8 mt-1.5">
                  {slide.quote}
                </p>
                <Image
                  src={assets.double_quotes_r}
                  alt="double_quotes_r"
                  width={48}
                  height={48}
                  className="ml-auto mt-auto pt-3"
                />
              </div>
              <div className="space-y-0.5 text-center shrink-0">
                <h3 className="text-base font-medium text-gray-900">
                  {slide.name}
                </h3>
                <span className="text-sm text-gray-600">
                  {slide.advisor}{" "}
                  <span className="text-sm text-[#564FFD] font-medium">
                    {slide.company}
                  </span>
                </span>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
};

export default Page;
