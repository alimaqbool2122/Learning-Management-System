"use client";
import {
  courseDetails,
  courseIncludes,
  socialLink,
} from "@/data/course-details";
import { courses } from "@/data/courses";
import { AlarmIcon, CopyIcon } from "../svg/Icons";
import { useRouter, useParams } from "next/navigation";
import ROUTES from "@/constants/routes";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, setGiftCourse } from "@/redux/services/cartSlice";
import { toggleWishlistItem } from "@/redux/services/wishlistSlice";
import { toast } from "react-toastify";
import { useAuth } from "@/contexts/authProvider";

const Cart = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { getToken } = useAuth();
  const token = getToken();
  const { id } = useParams();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const giftCourse = useSelector((state) => state.cart.giftCourse);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const course = courses.find((c) => String(c.id) === String(id));

  const coursePayload = course
    ? {
        id: course.id,
        title: course.title,
        image: course.image,
        price: course.price,
        rating: course.ratings,
      }
    : null;

  const processCourseAction = (isGift = false, isBuyNow = false) => {
    if (!token) {
      toast.warn("Please login first to continue!");
      setTimeout(() => {
        router.push(ROUTES.SIGN_IN);
      }, 2000);
      return;
    }

    if (!course) return;
    const isAlreadyAdded = isGift
      ? giftCourse?.id === course.id
      : cartItems.some((i) => i.id === course.id);

    if (isAlreadyAdded) {
      toast.warn(
        isGift ? "Course already in gift" : "Course already in the cart",
      );
      return;
    }

    const payload = isGift ? coursePayload : { ...coursePayload, quantity: 1 };

    dispatch(isGift ? setGiftCourse(payload) : addToCart(payload));
    toast.success(isGift ? "Course added to gift" : "Course added to cart");

    const targetRoute = isGift
      ? ROUTES.GIFT_COURSE
      : isBuyNow
        ? ROUTES.SHOPPING_CART
        : null;
    if (targetRoute) setTimeout(() => router.push(targetRoute), 2000);
  };

  const handleGiftCourse = () => processCourseAction(true);
  const handleAddToCart = () => processCourseAction(false);
  const handleBuyNow = () => processCourseAction(false, true);

  const handleToggleWishlist = () => {
    if (!token) {
      toast.warn("Please login first to continue!");
      setTimeout(() => {
        router.push(ROUTES.SIGN_IN);
      }, 2000);
      return;
    }

    if (!coursePayload) return;
    const isAlreadyAdded = wishlistItems.some((i) => i.id === course.id);

    if (isAlreadyAdded) {
      toast.warn("Course already in wishlist");
      return;
    }

    dispatch(toggleWishlistItem(coursePayload));
    toast.success("Course added to wishlist");
  };

  return (
    <div className="col-span-12 xl:col-span-4 space-y-6 w-full sm:max-w-106 mx-auto h-fit bg-white py-6 border border-[#E9EAF0] shadow-[0px_6px_16px_0px_rgba(0,0,0,0.06)]">
      <div className="px-6 border-b border-[#E9EAF0] pb-6 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-lg md:text-2xl text-gray-900">$14.00</span>
            <del className="text-base text-gray-500">$26.00</del>
          </div>
          <span className="bg-[#FFEEE8] px-3 py-2 text-sm text-[#FF6636] font-medium uppercase">
            56% off
          </span>
        </div>
        <div className="flex items-center gap-2">
          <AlarmIcon />
          <span className="text-sm font-medium text-[#E34444]">
            2 days left at this price!
          </span>
        </div>
      </div>

      <ul className="px-6 border-b border-[#E9EAF0] pb-6 space-y-4">
        {courseDetails.map((item, i) => (
          <li key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">{item.icon}</span>
              <span className="text-gray-900 text-sm">{item.title}</span>
            </div>
            <span className="text-sm text-gray-600">{item.description}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-3 px-6 border-b border-[#E9EAF0] pb-6">
        <button
          onClick={handleAddToCart}
          className="w-full py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-lg font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-gray-900"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="w-full py-3 border-2 border-[#FFEEE8] bg-[#FFEEE8] text-[#FF6636] text-lg font-semibold capitalize duration-400 ease-linear hover:bg-[#FF6636] hover:text-white hover:border-[#FF6636]"
        >
          Buy now
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleWishlist}
            className="w-full py-2 bg-white text-gray-700 border border-[#E9EAF0] text-sm font-semibold capitalize"
          >
            Add to wishlist
          </button>
          <button
            onClick={handleGiftCourse}
            className="w-full py-2 bg-white text-gray-700 border border-[#E9EAF0] text-sm font-semibold capitalize"
          >
            Gift Course
          </button>
        </div>
        <p className="text-gray-500 text-sm text-center -mx-6">
          <strong className="text-gray-600 text-sm font-medium">Note:</strong>{" "}
          all course have 30-days money-back guarantee
        </p>
      </div>

      <div className="px-6 border-b border-[#E9EAF0] pb-6 space-y-4">
        <h2 className="text-base font-medium text-gray-900">
          This course includes:
        </h2>
        <ul className="space-y-3">
          {courseIncludes.map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="text-[#FF6636]">{item.icon}</span>
              <span className="text-gray-700 text-sm">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="px-6 space-y-4.5">
        <h2 className="text-base font-medium text-gray-900">
          Share this course:
        </h2>
        <ul className="flex items-center gap-2">
          <li>
            <button className="flex items-center gap-3 px-3 2xl:px-5 py-3 bg-[#F5F7FA] text-sm text-gray-700 font-medium">
              <CopyIcon />
              <span className="hidden 2xl:block">Copy link</span>
            </button>
          </li>
          {socialLink.map((item) => (
            <li key={item.id}>
              <button className="size-12 grid place-content-center bg-[#F5F7FA] text-gray-700 text-sm font-medium">
                {item.icon}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Cart;
