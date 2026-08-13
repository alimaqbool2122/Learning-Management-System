"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import ROUTES from "@/constants/routes";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { categories } from "@/data/home";

export default function Categories() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section className="container pb-12 xl:pb-20 space-y-8 xl:space-y-10 overflow-hidden">
      {/* Title animates in first */}
      <h2
        data-aos="fade-up"
        data-aos-duration="600"
        className="text-[#1D2026] font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize pt-5"
      >
        Browse top category
      </h2>

      <ul className="grid grid-cols-12 gap-6">
        {categories.map(({ id, title, courses, bg, icon }, index) => (
          <li
            key={id}
            data-aos="fade-up"
            data-aos-delay={200 + index * 100}
            data-aos-duration="600"
            className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3"
          >
            <Link
              href="/"
              className={`flex items-center gap-5 p-5 duration-500 hover:shadow-[0px_12px_32px_rgba(29,32,38,0.1)] ${bg}`}
            >
              <div className="size-16 shrink-0 bg-white grid place-content-center">
                <Image src={icon} alt={title} width={32} height={32} />
              </div>
              <div className="space-y-2 min-w-0">
                <h3 className="text-base text-[#1D2026] font-medium line-clamp-1">
                  {title}
                </h3>
                <p className="text-sm text-[#6E7485]">{courses}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div
        data-aos="fade-up"
        data-aos-delay={200 + categories.length * 100}
        data-aos-duration="600"
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <p className="text-sm text-[#4E5566]">
          We have more category & subcategory.
        </p>
        <Link
          href={ROUTES.ALL_CATEGORIES}
          className="text-sm text-[#FF6636] font-medium flex items-center gap-2 duration-500 hover:text-[#1D2026]"
        >
          Browse All
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
