import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import { navLinks } from "@/data/home";
import {
  CardsIcon,
  ChatDotIcon,
  HeartIcon,
  NotificationIcon,
  ShoppingCartIcon,
  StarIcon,
} from "@/components/svg/Icons";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const navLinkClass =
  "relative inline-block text-base font-medium py-6.25 capitalize duration-400 ease-linear hover:text-[#FF6636]";
const navLinkActive =
  "text-[#FF6636] after:content-[''] after:absolute after:left-0 after:top-18 after:w-full after:h-0.5 after:rounded-[5px] after:bg-[#FF6636]";
const navLinkInactive = "text-[#42414b]";

export default function DesktopNavigation() {
  const [active, setActive] = useState(false);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const btnRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const handleshopingcart = () => {
    router.push(ROUTES.SHOPPING_CART);
  };
  const handleWishlist = () => {
    router.push(ROUTES.WISHLIST);
  };
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const totalWishlist = wishlistItems.length;
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (btnRef.current && !btnRef.current.contains(e.target)) {
        setActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white hidden xl:block">
      <div className="px-8 flex items-center justify-between">
        <Link href={ROUTES.HOME} className="inline-block py-1.25">
          <Image
            src={assets.LOGO}
            alt=""
            width={153}
            height={40}
            className="w-38.25 h-10"
          />
        </Link>

        <nav>
          <ul className="flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`${navLinkClass} ${pathname === href ? navLinkActive : navLinkInactive}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="relative"
              onClick={handleshopingcart}
            >
              <ShoppingCartIcon />

              {totalQuantity > 0 && (
                <span className="absolute -top-1.25 -right-1.75 size-4.5 rounded-full bg-[#FF6636] text-[10px] text-white font-bold grid place-content-center">
                  {totalQuantity}
                </span>
              )}
            </button>
            {/* notification */}
            <div className="relative pt-1.5" ref={btnRef}>
              <button
                type="button"
                className="relative"
                onClick={() => setActive(!active)}
              >
                <NotificationIcon />
                <span className="absolute left-3.25 top-px size-2 bg-[#FF6636] border border-white rounded-full"></span>
              </button>
              {/* notification card */}
              <div
                className={`absolute top-10 right-0 bg-white w-108 border border-[#E9EAF0] shadow-[0px_4px_20px_0px_rgba(29,32,38,0.12)] z-40 pb-3 transition-all duration-400 ease-out origin-top ${
                  active
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9EAF0] mb-3">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Notification
                  </h2>
                  <span className="text-sm text-gray-700">Mark as Read</span>
                </div>
                <ul>
                  <li>
                    <button className="flex items-start text-start gap-3 pl-5 pr-6 py-3 duration-300 ease-linear hover:bg-[#F5F7FA]">
                      <div className="size-8 bg-[#FF6636] grid place-items-center rounded-full text-white shrink-0">
                        <StarIcon />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-gray-700 text-sm">
                          <b className="text-gray-900 font-medium">John</b> give
                          a 5 star rating on your course “2021 ui/ux design with
                          figma”
                        </p>
                        <p className="text-xs text-gray-500">5 mins ago</p>
                      </div>
                    </button>
                  </li>
                  <li>
                    <button className="flex items-start text-start gap-3 pl-5 pr-6 py-3 duration-300 ease-linear hover:bg-[#F5F7FA]">
                      <div className="size-8 bg-[#FF6636] grid place-items-center rounded-full text-white shrink-0">
                        <ChatDotIcon />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-gray-700 text-sm">
                          <b className="text-gray-900 font-medium">Kevin</b>{" "}
                          comments on your lecture “What is ux” in “2021 ui/ux
                          design with figma”
                        </p>
                        <p className="text-xs text-gray-500">Just now</p>
                      </div>
                    </button>
                  </li>
                  <li>
                    <button className="flex items-start text-start gap-3 pl-5 pr-6 py-3 duration-300 ease-linear hover:bg-[#F5F7FA]">
                      <div className="size-8 bg-[#FF6636] grid place-items-center rounded-full text-white shrink-0">
                        <CardsIcon />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-gray-700 text-sm">
                          <b className="text-gray-900 font-medium">Sraboni</b>{" "}
                          purchase your course “2021 ui/ux design with figma”
                        </p>
                        <p className="text-xs text-gray-500">6 mins ago</p>
                      </div>
                    </button>
                  </li>
                  <li>
                    <button className="flex items-start text-start gap-3 pl-5 pr-6 py-3 duration-300 ease-linear hover:bg-[#F5F7FA]">
                      <div className="size-8 bg-[#FF6636] grid place-items-center rounded-full text-white shrink-0">
                        <CardsIcon />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-gray-700 text-sm">
                          <b className="text-gray-900 font-medium">Arif</b>{" "}
                          purchase your course “2021 ui/ux design with figma”
                        </p>
                        <p className="text-xs text-gray-500">19 mins ago</p>
                      </div>
                    </button>
                  </li>
                  <li>
                    <button className="flex items-start text-start gap-3 pl-5 pr-6 py-3 duration-300 ease-linear hover:bg-[#F5F7FA]">
                      <div className="size-8 bg-[#FF6636] grid place-items-center rounded-full text-white shrink-0">
                        <StarIcon />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-gray-700 text-sm">
                          <b className="text-gray-900 font-medium">Monir</b>{" "}
                          give a 5 star rating on your course “2021 ui/ux design
                          with figma”
                        </p>
                        <p className="text-xs text-gray-500">5 mins ago</p>
                      </div>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <button type="button" className="relative" onClick={handleWishlist}>
              <HeartIcon />

              {totalWishlist > 0 && (
                <span className="absolute -top-1.25 -right-1.75 size-4.5 rounded-full bg-[#FF6636] text-[10px] text-white font-bold grid place-content-center">
                  {totalWishlist}
                </span>
              )}
            </button>
          </div>
          <div className="flex items-center">
            <Link
              href={ROUTES.SIGN_IN}
              className="inline-block py-2.5 px-5 text-base rounded-sm text-[#202029] bg-transparent capitalize font-medium duration-500 ease-linear hover:text-[#FF6636]"
            >
              Sign in
            </Link>
            <Link
              href={ROUTES.SIGN_UP}
              className="inline-block py-2.5 px-5 text-base rounded-sm text-white bg-[#202029] capitalize font-medium duration-500 ease-linear hover:bg-[#FF6636]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
