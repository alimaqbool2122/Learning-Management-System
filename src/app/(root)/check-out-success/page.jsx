import ROUTES from "@/constants/routes";
import Link from "next/link";

const page = () => {
  return (
    <div className="grid place-items-center h-screen px-3">
      <div className="space-y-8 max-w-133 mx-auto text-center">
        <h2 className="text-gray-900 font-semibold text-2xl md:text-3xl capitalize">
          Your order is successfully placed
        </h2>
        <p className="text-lg text-gray-700">
          Thank you for your order! You will receive an email confirmation
          shortly.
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
  );
};

export default page;
