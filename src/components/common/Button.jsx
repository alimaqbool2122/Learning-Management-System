import Link from "next/link";

const Button = ({
  href,
  children,
  icon: Icon,
  type = "button",
  className = "",
  ...props
}) => {
  const buttonClasses = `
    flex items-center gap-3
    px-6 py-3.5
    bg-[#FFEEE8]
    border-2 border-[#FFEEE8]
    text-[#FF6636]
    text-base font-semibold
    capitalize
    duration-500 ease-linear
    hover:bg-[#FF6636]
    hover:text-white
    hover:border-[#FF6636]
    ${className}
  `;

  // If href exists → render Link
  if (href) {
    return (
      <Link href={href} className={buttonClasses} {...props}>
        {children}
        {Icon && <Icon />}
      </Link>
    );
  }

  // If href doesn't exist → render button
  return (
    <button type={type} className={buttonClasses} {...props}>
      {children}
      {Icon && <Icon />}
    </button>
  );
};

export default Button;
