"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import { navLinks } from "@/data/home";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import {
  CrossIcon,
  FacebookIcon,
  InstragarmIcon,
  LinkedinIcon,
  ShoppingCartIcon,
  TwitterIcon,
  YoutubeIcon,
} from "../svg/Icons";

const socialIcons = [
  { id: "1", icon: <InstragarmIcon /> },
  { id: "2", icon: <LinkedinIcon /> },
  { id: "3", icon: <TwitterIcon /> },
  { id: "4", icon: <YoutubeIcon /> },
  { id: "5", icon: <FacebookIcon /> },
];

const MoblieNavigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const pathname = usePathname();
  const router = useRouter();
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const handleshopingcart = () => {
    router.push(ROUTES.SHOPPING_CART);
    setMenuOpen(false);
  };
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <div className="bg-white xl:hidden">
      <div className="container flex items-center justify-between py-2.5">
        <Link
          href={ROUTES.HOME}
          onClick={() => setMenuOpen(false)}
          className="inline-block py-1.25"
        >
          <Image
            src={assets.LOGO}
            alt="E-tutor logo"
            className="w-38.25 h-10"
            width={145}
            height={40}
            priority
          />
        </Link>

        {menuOpen && (
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/50 transform transition-all duration-500 ease-in-out z-20 xl:hidden"
          />
        )}

        <nav
          className={`fixed top-0 left-0 w-full md:w-75 bg-white h-screen p-4 overflow-hidden transform transition-all duration-500 ease-in-out z-50 ${
            menuOpen
              ? "translate-x-0 opacity-100 visible"
              : "-translate-x-full opacity-0 invisible"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href={ROUTES.HOME}
              onClick={() => setMenuOpen(false)}
              className="inline-block py-1.25"
            >
              <Image
                src={assets.LOGO}
                alt="E-tutor logo"
                className="w-38.25 h-10"
                width={145}
                height={40}
                loading="lazy"
              />
            </Link>

            <div className="flex items-center gap-6">
              <button className="relative" onClick={handleshopingcart}>
                <ShoppingCartIcon />
                {totalQuantity > 0 && (
                  <div className="absolute -top-1.25 -right-1.75 size-4.5 rounded-full bg-[#FF6636] flex items-center justify-center">
                    <span className="text-[10px] text-white text-center font-bold py-1 px-2">
                      {totalQuantity}
                    </span>
                  </div>
                )}
              </button>

              <button
                onClick={() => setMenuOpen(false)}
                className="size-7.5 bg-[#ebebf2] grid place-items-center"
              >
                <CrossIcon />
              </button>
            </div>
          </div>

          <ul className="my-7 space-y-1.25">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <li key={i}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`inline-block text-base font-medium py-2.5 pl-4 w-full capitalize duration-400 ease-linear ${
                      isActive
                        ? "bg-[#FF6636] text-white"
                        : "text-[#42414b] bg-transparent"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="absolute bottom-5 left-1/2 -translate-1/2 flex items-center gap-3">
            {socialIcons.map((icon) => (
              <li key={icon.id}>
                <button className="size-9 flex items-center justify-center rounded-sm border border-[#ebebf2]">
                  {icon.icon}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="flex w-7.5 h-7.5 cursor-pointer items-center justify-center"
          onClick={() => setMenuOpen(true)}
        >
          <span className='block w-7.5 h-1 -mt-0.5 relative bg-[#202029] before:content-[""] before:absolute before:-top-2.25 before:left-0 before:w-full before:h-full before:bg-[#202029] after:content-[""] after:absolute after:top-2.25 after:left-0 after:w-full after:h-full after:bg-[#202029]' />
        </div>
      </div>
    </div>
  );
};

export default MoblieNavigation;
