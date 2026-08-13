import Link from "next/link";
import Image from "next/image";
import ROUTES from "@/constants/routes";
import { StarIcon, UserIcon } from "@/components/svg/Icons";

const InstructorCard = ({ instructor }) => {
  return (
    <li className="bg-white border border-gray-100 duration-500 ease-linear hover:shadow-[0_12px_48px_0px_rgba(29,32,38,0.12)]">
      <Link href={ROUTES.INSTRUCTOR_PROFILE(instructor.slug)} className="block">
        <span className="relative aspect-244/244 block overflow-hidden">
          <Image
            src={instructor.image}
            alt={instructor.name}
            fill
            className="object-contain"
          />
        </span>
      </Link>
      <div className="p-3 text-center">
        <Link href={ROUTES.INSTRUCTOR_PROFILE(instructor.slug)}>
          <h3 className="text-base font-medium text-gray-900 capitalize mb-1 duration-500 hover:text-[#FF6636]">
            {instructor.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm capitalize">
          {instructor.instructor}
        </p>
        <div className="border-t border-[#E9EAF0] mt-3 pt-3 -mx-3" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[#FD8E1F]">
            <StarIcon width={20} height={20} />
            <span className="text-sm text-[#4E5566] font-medium">
              {instructor.ratings}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[#564FFD]">
            <UserIcon />
            <span className="text-sm text-[#4E5566] font-medium">
              {instructor.student}
            </span>
            <span className="text-sm text-[#8C94A3]">students</span>
          </div>
        </div>
      </div>
    </li>
  );
};

export default InstructorCard;
