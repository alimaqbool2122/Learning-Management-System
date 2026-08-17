import { ArrowRightIcon, CheckIcon } from "@/components/svg/Icons";
import ROUTES from "@/constants/routes";
import { careerDetails } from "@/data/career";
import Link from "next/link";

const page = () => {
  const courseReq = [
    {
      id: 1,
      text: "Vestibulum hendrerit facilisis libero, pretium condimentum ipsum vulputate at.",
    },
    {
      id: 2,
      text: "Quisque varius auctor augue id blandit. ",
    },
    {
      id: 3,
      text: "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
    },
    {
      id: 4,
      text: "Ut ut magna condimentum, pharetra est nec, lacinia nulla.",
    },
    { id: 5, text: "Aliquam tempus mollis sem eget ullamcorper. " },
    {
      id: 6,
      text: "Donec non orci eget lorem laoreet ullamcorper et et magna. ",
    },
    {
      id: 7,
      text: "Curabitur quis ipsum sollicitudin, sagittis elit in, sodales felis. ",
    },
    {
      id: 8,
      text: "Nam bibendum tristique nibh id tristique.",
    },
    {
      id: 9,
      text: "Vestibulum lorem libero, rutrum vitae tincidunt quis, sodales quis neque.",
    },
  ];
  const forWhat = [
    {
      id: 1,
      text: "Nulla facilisi. Integer non euismod neque. ",
    },
    {
      id: 2,
      text: "Suspendisse a ligula posuere, convallis dui et, commodo nisl.",
    },
    {
      id: 3,
      text: "Suspendisse a ligula posuere, convallis dui et, commodo nisl aliquam iaculis tristique nulla. ",
    },
    {
      id: 4,
      text: "Donec dolor nunc, ultrices ac imperdiet eu, dignissim ut purus",
    },
    {
      id: 5,
      text: "Mauris et tellus in mauris commodo varius nec sit amet urna.",
    },
    {
      id: 6,
      text: "Integer bibendum, tellus luctus laoreet pulvinar.",
    },
    {
      id: 7,
      text: "Donec dolor nunc, ultrices ac imperdiet eu, dignissim ut purus. Aliquam erat volutpat.",
    },
  ];
  return (
    <div className="pt-19 pb-10 xl:pb-20 space-y-10">
      <div className="bg-[#F5F7FA] py-10 xl:py-20">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 lg:gap-0">
            <div className="space-y-5 lg:space-y-10">
              <div className="space-y-3.5">
                <ul className="flex flex-wrap items-center gap-4">
                  {careerDetails.facts.map((fact) => (
                    <li key={fact.id} className="flex items-center gap-1.5">
                      <span className={fact.color}>{fact.icons}</span>
                      <span className="text-sm text-gray-700">
                        {fact.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <h4 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px]">
                  {careerDetails.title}
                </h4>
              </div>
              <ul className="grid grid-cols-12 gap-6">
                {careerDetails.info.map((info) => (
                  <li
                    key={info.id}
                    className="col-span-12 md:col-span-6 space-y-2 text-center md:text-start"
                  >
                    <p className="text-base font-medium text-[#FF6636]">
                      {info.label}
                    </p>
                    <p className="text-base text-gray-900 max-w-60 mx-auto md:mx-0">
                      {info.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
              className="inline-flex items-center gap-3 mt-2 px-6 py-3.25 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
            >
              Apply now <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
      <div className="md:max-w-162 px-3 md:px-0 mx-auto space-y-10">
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-medium">Who we are</h2>
          <p className="text-sm text-gray-600">
            Sed lacinia accumsan eros in pretium. Praesent vitae eros
            condimentum, elementum nisl quis, vestibulum nulla. Aenean quis nibh
            ullamcorper, suscipit magna et, pretium nisi. Sed sed egestas mi.
            Donec viverra efficitur ipsum, ut cursus risus fringilla id.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-medium">Requirements</h2>
          <ul className="space-y-2.5">
            {courseReq.map((item) => (
              <li key={item.id} className="flex items-center gap-2">
                <div className="size-1 bg-gray-900 rounded-full shrink-0" />
                <p className="text-sm text-gray-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-medium">Benefits</h2>
          <ul className="space-y-3">
            {forWhat.map((item) => (
              <li
                key={item.id}
                className="flex items-start md:items-center gap-2 text-[#FF6636]"
              >
                <span className="shrink-0">
                  <CheckIcon width={20} height={20} />
                </span>
                <p className="text-sm text-gray-700">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-medium">Salery</h2>
          <p className="text-sm text-gray-600">
            Based on Skills [20K - 40K (USD) and Other Benefits
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg md:text-xl font-medium">Job Nature</h2>
          <p className="text-sm text-gray-600">
            <b>Job Type:</b> Full Time <br />
            Office Hours: 9 AM to 5 PM (Sat-Thurs) 6 days (We will consider
            remote as well)
          </p>
          <p className="text-sm text-gray-600">
            <b>Location:</b> 1702 Olympic Boulevard, Santa Monica, CA 90404
          </p>
        </div>
        <div className="flex items-center justify-center">
          <Link
            href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
            className="inline-flex items-center gap-3 mt-2 px-6 py-3.25 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
          >
            Apply now <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
