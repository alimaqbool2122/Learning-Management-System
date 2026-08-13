import Link from "next/link";
import Image from "next/image";
import { assets } from "../../constants/assets";

export default function Breadcrumb({ items = [] }) {
  return (
    <div className="flex items-center flex-wrap gap-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {/* Breadcrumb Link */}
          <Link
            href={item.href}
            className="text-sm text-gray-600 duration-300 ease-linear hover:text-[#FF6636]"
          >
            {item.label}
          </Link>

          {/* Arrow (except last item) */}
          {index !== items.length - 1 && (
            <Image
              src={assets.ChevronRight}
              alt="arrow"
              width={14}
              height={14}
            />
          )}
        </div>
      ))}
    </div>
  );
}
