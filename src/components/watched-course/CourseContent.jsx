import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CaretDownIcon } from "../svg/Icons";
import { curriculumData } from "@/data/course-details";
const CourseContent = () => {
  return (
    <div className="col-span-12 xl:col-span-5 space-y-6">
      {/* course progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg md:text-xl text-gray-900 font-semibold">
            Course Contents
          </h2>
          <span className="text-sm text-[#23BD33] font-semibold">
            15% Completed
          </span>
        </div>
        <div className="w-full h-1 bg-[#E9EAF0]">
          <div className="w-1/4 h-1 bg-[#23BD33]"></div>
        </div>
      </div>
      {/* course accordin */}
      <Accordion
        type="single"
        collapsible
        defaultValue="item-0"
        className="border border-[#E2E8F0] divide-y divide-[#E2E8F0]"
      >
        {curriculumData.map((item, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="group transition-all duration-500 ease-in-out data-[state=open]:relative data-[state=open]:z-10"
          >
            <AccordionTrigger className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:items-center p-4.5 border-none cursor-pointer transition-all duration-500 hover:no-underline [&>svg]:hidden group">
              <div className="flex items-center gap-2">
                <span className="text-[#6E7485] transition-transform duration-500 ease-in-out group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#FF6636]">
                  <CaretDownIcon width={20} height={20} />
                </span>
                <span className="text-sm text-gray-900 font-normal transition-transform duration-500 ease-in-out group-data-[state=open]:text-[#FF6636] group-data-[state=open]:font-medium">
                  {item.title}
                </span>
              </div>
              <ul className="flex items-center gap-4">
                <li className="flex items-center gap-1.5">
                  {item.playIcon}
                  <span className="text-sm text-gray-700 font-normal">
                    {item.total_lectures}
                  </span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-[#FD8E1F]">{item.clockIcon}</span>
                  <span className="text-sm text-gray-700 font-normal">
                    {item.lecture_time}
                  </span>
                </li>
              </ul>
            </AccordionTrigger>

            <AccordionContent className="px-4.5 pb-4">
              <ul className="space-y-3.5">
                {item.course_Content.map((lecture, j) => (
                  <li key={j} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {lecture.icon}
                      <span className="text-sm text-gray-700">
                        {lecture.title}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {lecture.duration}
                    </span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default CourseContent;
