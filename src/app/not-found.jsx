import Header from "@/components/header/Header";
import ROUTES from "@/constants/routes";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex-1">
        <div className="grid place-items-center h-screen px-3">
          <div className="space-y-8 max-w-133 mx-auto text-center">
            <div className="space-y-4">
              <span className="text-7xl text-gray-100 font-semibold block">
                Error 404
              </span>
              <h2 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-[40px] capitalize">
                Oops! page not found
              </h2>
            </div>
            <p className="text-lg text-gray-700">
              Something went wrong. It’s look that your requested could not be
              found. It's look like the link is broken or the page is removed.
            </p>
            <div className="grid place-items-center">
              <Link
                href={ROUTES.HOME}
                className="inline-block mt-2 px-8 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
              >
                Go Back Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
