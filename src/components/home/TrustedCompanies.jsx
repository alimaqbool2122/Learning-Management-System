import Image from "next/image";
import { trustedCompanies } from "@/data/home";

export default function TrustedCompanies() {
  return (
    <section className="container py-12 xl:py-20">
      <div className="grid grid-cols-12 items-center gap-6">
        <div className="col-span-12 xl:col-span-4 space-y-4 text-center xl:text-start">
          <h2 className="text-[28px] md:text-[32px] text-gray-900 font-semibold">
            6.3k trusted companies
          </h2>
          <p className="text-sm text-gray-600 max-w-85 mx-auto xl:mx-0">
            Nullam egestas tellus at enim ornare tristique. Class aptent taciti
            sociosqu ad litora torquent per conubia nostra.
          </p>
        </div>
        <ul className="col-span-12 xl:col-span-8 grid grid-cols-12 gap-6">
          {trustedCompanies.map(({ id, logo }) => (
            <li
              key={id}
              className="col-span-6 md:col-span-4 lg:col-span-3 h-25 bg-white shadow-[0px_0px_32px_0px_rgba(9,26,68,0.07)] grid place-items-center"
            >
              <Image
                src={logo}
                alt=""
                width={100}
                height={100}
                className="object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
