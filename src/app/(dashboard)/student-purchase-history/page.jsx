import { ArrowRightIcon, StarIcon } from "@/components/svg/Icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { purchaseHistory } from "@/data/purchase-history";
import Image from "next/image";

const page = () => {
  return (
    <div className="container pb-12 lg:pb-20">
      <div className="space-y-10 sm:-mx-3">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Purchase History
          </h2>
        </div>
        {/* Purchase History */}
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="space-y-6"
        >
          {purchaseHistory.map((item, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="group transition-all duration-500 ease-in-out data-[state=open]:relative data-[state=open]:z-10 data-[state=open]:shadow-[0px_6px_16px_0px_rgba(0,0,0,0.06)] data-[state=open]:bg-white border-b-0 border-none"
            >
              <AccordionTrigger className="flex flex-col gap-3 p-4 md:p-6 border border-[#E9EAF0] rounded-none cursor-pointer transition-all duration-500 hover:no-underline [&>svg]:hidden group">
                <div className="flex items-center justify-between w-full">
                  <span className="text-lg text-gray-900 font-normal transition-transform duration-500 ease-in-out group-data-[state=open]:text-[#FF6636] group-data-[state=open]:font-medium">
                    {item.title}
                  </span>
                  <div className="size-12 bg-[#F5F7FA] grid place-items-center transition-transform duration-500 ease-in-out group-data-[state=open]:bg-[#FF6636]">
                    <span className="rotate-90 transition-transform duration-500 ease-in-out group-data-[state=open]:-rotate-90 group-data-[state=open]:text-white">
                      <ArrowRightIcon />
                    </span>
                  </div>
                </div>
                <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {item.Funfact.map((funfact) => (
                    <li key={funfact.id} className="flex items-center gap-1.5">
                      <span className={` ${funfact.color}`}>
                        {funfact.icon}
                      </span>
                      <span className="text-sm text-gray-700">
                        {funfact.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </AccordionTrigger>

              <AccordionContent className="p-4 md:p-6 border border-t-0 border-[#E9EAF0]">
                <ul className="grid grid-cols-12 gap-6">
                  {item.purchaseData.map((data) => (
                    <li
                      key={data.id}
                      className="col-span-6 flex flex-wrap items-center gap-5"
                    >
                      <div className="relative w-40 h-30 overflow-hidden shrink-0">
                        <Image
                          src={data.image}
                          alt={data.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex flex-col justify-between self-stretch">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-[#FD8E1F]">
                            <StarIcon width={20} height={20} />
                            <span className="text-sm text-gray-900 font-medium mt-0.5">
                              4.7{" "}
                              <span className="text-sm text-gray-500">
                                (451,444 Review)
                              </span>
                            </span>
                          </div>
                          <h3 className="text-base font-medium text-gray-900 max-w-77">
                            {data.title}
                          </h3>
                          <p className="text-xl text-[#FF6636] font-medium">
                            {data.price}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm text-gray-400">
                            Course by:
                          </span>
                          <p className="text-sm text-gray-700 font-medium">
                            {data.instructor}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default page;
