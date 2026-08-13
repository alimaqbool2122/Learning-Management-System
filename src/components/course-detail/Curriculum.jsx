import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CaretDownIcon } from "../svg/Icons";
import { curriculum, curriculumData } from "@/data/course-details";

const Curriculum = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-2 md:gap-0 md:items-center md:justify-between">
        <h2 className="text-xl md:text-2xl font-semibold">Curriculum</h2>
        <ul className="flex items-center gap-4">
          {curriculum.map((item) => (
            <li key={item.id} className="flex items-center gap-1.5">
              <span className="text-[#FD8E1F]">{item.icon}</span>
              <span className="text-sm text-gray-700">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>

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
                <span className="text-base text-gray-900 font-normal transition-transform duration-500 ease-in-out group-data-[state=open]:text-[#FF6636] group-data-[state=open]:font-medium">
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

export default Curriculum;
