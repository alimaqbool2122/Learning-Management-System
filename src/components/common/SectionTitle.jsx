import Link from "next/link";

const SectionTitle = ({ title, items = [] }) => {
  return (
    <div className="bg-[#F5F7FA] py-10 text-center space-y-4">
      <h1 className="text-xl md:text-2xl text-gray-900 font-semibold capitalize">
        {title}
      </h1>

      <nav className="flex items-center justify-center flex-wrap gap-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <Link
              href={item.href}
              className={`text-sm duration-400 ease-linear hover:text-[#FF6636] ${
                index === items.length - 1 ? "text-gray-900" : "text-[#6E7485]"
              }`}
            >
              {item.label}
            </Link>

            {index !== items.length - 1 && (
              <span className="text-sm text-[#6E7485]">/</span>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default SectionTitle;
