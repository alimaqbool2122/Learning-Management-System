"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ROUTES from "@/constants/routes";
import { footerData } from "@/data/home";
import SearchableSelect from "../common/SearchableSelect";

const linkClass =
  "relative text-gray-500 text-sm capitalize duration-400 ease-linear hover:text-white before:content-[''] before:absolute before:left-0 before:-bottom-1.5 before:h-0.5 before:w-[0%] before:bg-[#FF6636] before:duration-500 hover:before:w-full";

function NavColumn({ title, links, className }) {
  return (
    <div className={className}>
      <h3 className="text-white font-medium text-base mb-5 uppercase">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.footerLink}>
            <Link href={link.href ?? "#"} className={linkClass}>
              {link.footerLink}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [languageOption, setLanguageOption] = useState("English");
  // language option
  const languageOptions = ["English", "Spanish", "French", "German"];
  const {
    footerBrandCol,
    topCategoriesCol,
    quickLinksCol,
    supportLinksCol,
    appDownloadLinksCol,
  } = footerData;
  const brand = footerBrandCol[0];

  return (
    <footer className="bg-gray-900">
      <div className="container py-12 xl:py-20">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 xl:col-span-4 mb-4 xl:mb-0">
            <div className="space-y-6.5">
              <div className="space-y-5">
                <Link href={ROUTES.HOME} aria-label="E-Tutor home">
                  <Image
                    src={brand.image}
                    width={176}
                    height={46}
                    alt=""
                    className="w-43.875 h-11.5"
                  />
                </Link>
                <p className="text-gray-500 text-sm font-medium md:max-w-78 leading-5.5">
                  {brand.footerText}
                </p>
              </div>
              <ul className="flex items-center gap-3">
                {brand.socialLink.map(({ id, icon }) => (
                  <li key={id}>
                    <button
                      type="button"
                      className="w-11.5 h-11.5 bg-[#363B47]/50 text-white grid place-content-center duration-400 ease-linear hover:bg-[#FF6636] hover:shadow-[0px_6px_20px_0px_rgba(204,82,43,0.5)]"
                    >
                      {icon}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <NavColumn
            title="Top 4 Category"
            links={topCategoriesCol}
            className="col-span-12 sm:col-span-6 lg:col-span-3 xl:col-span-2 mb-4 md:mb-0"
          />
          <NavColumn
            title="Quick Links"
            links={quickLinksCol}
            className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 mb-4 md:mb-0"
          />
          <NavColumn
            title="Support"
            links={supportLinksCol}
            className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 mb-4 sm:mb-0"
          />

          <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2">
            <h3 className="text-white font-medium text-base mb-5 uppercase">
              Download our app
            </h3>
            <ul className="space-y-3">
              {appDownloadLinksCol.map(({ icon, gettext, download }) => (
                <li key={download}>
                  <button
                    type="button"
                    className="w-42 py-3 bg-[#363B47]/50 flex items-center justify-center gap-3.5"
                  >
                    {icon}
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-gray-300">{gettext}</p>
                      <p className="text-base text-white font-medium">
                        {download}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#363B47]/60">
        <div className="container flex flex-wrap items-center justify-center md:justify-between gap-y-4 py-6">
          <p className="text-sm font-medium text-[#8C94A3] text-center md:text-start">
            © 2026 E-Tutor. Designed by{" "}
            <Link href="#" className="text-white">
              Malik Ali.
            </Link>{" "}
            All rights reserved
          </p>
          <SearchableSelect
            options={languageOptions}
            value={languageOption}
            onChange={setLanguageOption}
            emptyMessage="No language found"
            className="w-50 h-12 mt-0 border border-gray-800 text-white bg-transparent"
          />
        </div>
      </div>
    </footer>
  );
}
