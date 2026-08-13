"use client";
import SectionTitle from "@/components/common/SectionTitle";
import {
  ArrowRightIcon,
  CrossCircleIcon,
  StarIcon,
} from "@/components/svg/Icons";
import ROUTES from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "@/redux/services/cartSlice";
import { toggleWishlistItem } from "@/redux/services/wishlistSlice";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
    toast.success("Course removed from cart");
  };

  const handleMoveToWishlist = (item) => {
    dispatch(removeFromCart(item));
    const isAlreadyInWishlist = wishlistItems.some((i) => i.id === item.id);
    if (!isAlreadyInWishlist) {
      dispatch(toggleWishlistItem(item));
    }
    toast.success("Course moved to wishlist");
  };
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    if (typeof priceStr === "number") return priceStr;
    const cleaned = String(priceStr).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price),
    0,
  );
  const couponDiscountPercentage = cartItems.length > 0 ? 8 : 0;
  const discountAmount = (subtotal * couponDiscountPercentage) / 100;
  const taxes = cartItems.length > 0 ? subtotal * 0.05 : 0;
  const total = subtotal - discountAmount + taxes;
  const handleCheckout = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      setTimeout(() => {
        router.push(ROUTES.SHOPPING_CART);
      }, 2000);
    } else {
      router.push(ROUTES.CHECKOUT);
    }
  };

  const tableheaders = [
    {
      title: "Course",
      width: "w-140",
    },
    {
      title: "Prices",
      width: "w-50",
    },
    {
      title: "Action",
      width: "w-36.75",
    },
  ];
  const totalprice = [
    { label: "Subtotal", price: `$${subtotal.toFixed(2)} USD` },
    { label: "Coupon Discount", price: `${couponDiscountPercentage}%` },
    { label: "Taxs", price: `$${taxes.toFixed(2)} USD` },
  ];
  return (
    <div className="pt-19">
      <SectionTitle
        title="Shopping Cart"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Shopping Cart", href: ROUTES.SHOPPING_CART },
        ]}
      />
      {cartItems.length === 0 ? (
        <div className="container py-10 xl:py-20 text-center">
          <p className="text-lg text-[#6c757d]">
            Your cart is empty.{" "}
            <Link
              href={ROUTES.COURSES}
              className="text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
            >
              Continue shopping
            </Link>
          </p>
        </div>
      ) : (
        <div className="container py-10 xl:py-20 space-y-6">
          <h2 className="text-xl md:text-2xl font-semibold capitalize">
            Shopping Cart{" "}
            <span className="font-normal">({cartItems.length})</span>
          </h2>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 xl:col-span-9 overflow-x-auto">
              <table className="w-full table-auto border border-[#E9EAF0]">
                <thead>
                  <tr className="flex items-center px-6 py-5 border-b border-[#E9EAF0]">
                    {tableheaders.map((item, index) => (
                      <th className="text-left" key={index}>
                        <p
                          className={`text-sm text-gray-700 font-medium uppercase ${item.width}`}
                        >
                          {item.title}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="flex flex-col px-5.5">
                  {cartItems.map((item) => (
                    <tr
                      key={item.id}
                      className="py-6 border-b border-[#E9EAF0] last:border-none"
                    >
                      <td className="w-140">
                        <div className="flex items-center gap-5">
                          <button
                            onClick={() => handleRemove(item)}
                            className="text-gray-500 duration-300 ease-linear hover:text-gray-900 shrink-0"
                          >
                            <CrossCircleIcon />
                          </button>
                          <div className="relative w-40 h-30 overflow-hidden shrink-0">
                            <Image src={item.image} alt={item.title} fill />
                          </div>
                          <div className="flex flex-col justify-between self-stretch">
                            <div className="space-y-2">
                              <div className="flex items-center gap-1.5 text-[#FD8E1F]">
                                <StarIcon width={20} height={20} />
                                <span className="text-sm text-gray-900 font-medium mt-0.5">
                                  {item.rating}{" "}
                                  <span className="text-sm text-gray-500">
                                    (451,444 Review)
                                  </span>
                                </span>
                              </div>
                              <h3 className="text-base font-medium text-gray-900 max-w-77">
                                {item.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm text-gray-400">
                                Course by:
                              </span>
                              <p className="text-sm text-gray-700 font-medium">
                                Leslie Alexander
                              </p>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="w-50">
                        <div className="flex items-center gap-1">
                          <span className="text-xl font-medium text-[#FF6636]">
                            {item.price}
                          </span>
                          <del className="text-lg text-gray-500">
                            {item.discount}
                          </del>
                        </div>
                      </td>
                      <td className="">
                        <button
                          onClick={() => handleMoveToWishlist(item)}
                          className="text-sm text-[#CC522B] w-36.75 h-11 bg-[#FFEEE8] font-semibold duration-300 ease-linear hover:text-white hover:bg-[#FF6636]"
                        >
                          Move to Wishlist
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="col-span-12 xl:col-span-3 space-y-4">
              <ul className="border-b border-[#E9EAF0]">
                {totalprice.map((item, index) => (
                  <li key={index} className="flex justify-between space-y-4">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm text-gray-900 font-medium">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-base text-gray-900">Total:</span>
                <span className="text-2xl text-gray-900 font-semibold">
                  ${total.toFixed(2)} USD
                </span>
              </div>
              <button
                onClick={handleCheckout}
                className="inline-flex items-center justify-center w-full mt-2 gap-3 px-6 py-3.5 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
              >
                Proceed to checkout
                <ArrowRightIcon />
              </button>
              <div className="border-b border-[#E9EAF0] mt-2"></div>
              <div className="pt-2 space-y-4">
                <p className="text-sm font-medium text-gray-900">
                  Apply coupon code
                </p>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="w-full h-12 px-4.5 text-base text-gray-500 placeholder:text-base border border-[#E9EAF0] outline-[#FF6636]"
                  />
                  <button className="px-4.5 py-3 border-2 border-gray-900 bg-gray-900 text-white text-sm font-semibold capitalize duration-500 ease-linear hover:bg-transparent hover:text-gray-900">
                    Apply coupon
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
