"use client";
import SectionTitle from "@/components/common/SectionTitle";
import {
  CheckIcon,
  CreditCardIcon,
  CrossCircleIcon,
} from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { removeGiftCourse } from "@/redux/services/cartSlice";

const page = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const giftCourse = useSelector((state) => state.cart.giftCourse);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    if (typeof priceStr === "number") return priceStr;
    const cleaned = String(priceStr).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const subtotal = giftCourse ? parsePrice(giftCourse.price) : 0;
  const couponDiscountPercentage = giftCourse ? 8 : 0;
  const discountAmount = (subtotal * couponDiscountPercentage) / 100;
  const total = subtotal - discountAmount;
  const handleCheckout = (e) => {
    e.preventDefault();
    if (!giftCourse) {
      toast.error("Your gift course is empty!");
      setTimeout(() => {
        router.push(ROUTES.COURSES);
      }, 2000);
    } else {
      router.push(ROUTES.CHECKOUT);
    }
  };
  const handleRemove = () => {
    dispatch(removeGiftCourse());
    toast.success("Course removed from gift course");
  };
  // form submit
  const onSubmit = async (data) => {
    console.log(data);
    reset();
  };
  // card submit
  const onSubmitCard = async (data) => {
    console.log(data);
    reset();
  };
  const cardDetails = [
    {
      id: 1,
      icon: assets.Visa,
      number: "4855",
      hidden: "**** **** ****",
      date: "04/24",
      name: "Vako Shvili",
    },
    {
      id: 2,
      icon: assets.master,
      number: "5795",
      hidden: "**** **** ****",
      date: "04/24",
      name: "Vako Shvili",
    },
  ];
  return (
    <div className="pt-19">
      <SectionTitle
        title="Gift Course"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Course", href: ROUTES.COURSES },
          ...(giftCourse
            ? [
                {
                  label: giftCourse.title,
                  href: ROUTES.COURSES,
                },
              ]
            : []),
          { label: "Gift Course", href: ROUTES.GIFT_COURSE },
        ]}
      />
      {!giftCourse ? (
        <div className="container py-10 xl:py-20 text-center space-y-2">
          <p className="text-lg font-semibold text-gray-900">
            No Gift Courses Yet.
          </p>
          <p className="text-sm mt-1 text-gray-600 max-w-150 mx-auto">
            You haven’t added any courses to your gift list yet. Explore our
            courses and choose something special to gift to someone you care
            about!
          </p>
        </div>
      ) : (
        <div className="container grid grid-cols-12 py-12 lg:py-20 gap-6 xl:gap-0">
          <div className="col-span-12 lg:col-span-6 space-y-8">
            <h2 className="text-xl md:text-2xl xl:text-3xl text-gray-900 font-semibold capitalize">
              Gift Course
            </h2>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <h4 className="text-lg font-medium text-gray-900">
                Recipient's Information
              </h4>
              <div className="grid grid-cols-12 gap-4.5">
                {/* Full Name */}
                <div className="col-span-12">
                  <label
                    htmlFor="fullName"
                    className="text-sm font-normal text-gray-900"
                  >
                    Recipient's Name
                  </label>
                  <input
                    type="text"
                    className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                    {...register("fullName", {
                      required: "Full Name is required",
                      minLength: {
                        value: 3,
                        message: "Full Name must be at least 3 characters",
                      },
                    })}
                    placeholder="Full name"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
                {/* Email */}
                <div className="col-span-12">
                  <label
                    htmlFor="email"
                    className="text-sm font-normal text-gray-900"
                  >
                    Recipient's Email:
                  </label>
                  <input
                    type="text"
                    className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address including @",
                      },
                    })}
                    placeholder="Email Address"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                {/* Gift Message */}
                <div className="col-span-12">
                  <label
                    htmlFor="giftMessage"
                    className="text-sm font-normal text-gray-900"
                  >
                    Gift Message
                  </label>
                  <textarea
                    rows={3}
                    className="w-full text-base px-4 py-3 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636] resize-none"
                    {...register("giftMessage", {
                      required: "Gift Message is required",
                      minLength: {
                        value: 3,
                        message: "Gift Message must be at least 3 characters",
                      },
                    })}
                    placeholder="Add your personal message here... "
                  />
                  {errors.giftMessage && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.giftMessage.message}
                    </p>
                  )}
                </div>
              </div>
            </form>
            {/* payment method */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-900 pb-2">
                Payment Method
              </h4>
              <ul className="grid grid-cols-12 gap-4">
                {cardDetails.map((card) => (
                  <li
                    key={card.id}
                    className="col-span-12 flex items-center gap-6 px-6 py-2.5 border border-[#E9EAF0]"
                  >
                    <div className="relative w-8 h-8 shrink-0">
                      <Image src={card.icon} alt={card.name} fill />
                    </div>
                    <p className="text-sm text-gray-700 w-50">
                      {card.number}
                      <span className="font-medium">{card.hidden}</span>
                    </p>
                    <p className="text-sm text-gray-700 w-31">{card.date}</p>
                    <p className="text-sm text-gray-700 w-31">{card.name}</p>
                    <div className="size-6 grid place-items-center rounded-full bg-[#23BD33] text-white shrink-0">
                      <CheckIcon />
                    </div>
                  </li>
                ))}
              </ul>
              <button className="flex items-center justify-between w-full px-6 py-2.5 border border-[#E9EAF0]">
                <div className="flex items-center gap-6">
                  <div className="text-[#FF6636]">
                    <CreditCardIcon width={32} height={32} />
                  </div>
                  <p className="text-sm text-gray-700">New Payment Cards</p>
                </div>
                <div className="size-6 grid place-items-center rounded-full bg-[#23BD33] text-white">
                  <CheckIcon />
                </div>
              </button>
              {/* add payment method */}
              <form
                className="space-y-4 pt-2"
                onSubmit={handleSubmit(onSubmitCard)}
              >
                <div className="grid grid-cols-12 gap-4.5">
                  {/* Name */}
                  <div className="col-span-12">
                    <label
                      htmlFor="name"
                      className="text-sm font-normal text-gray-900"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                      {...register("name", {
                        required: "Name is required",
                        minLength: {
                          value: 3,
                          message: "Name must be at least 3 characters",
                        },
                      })}
                      placeholder="Name on card"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  {/* Card Number */}
                  <div className="col-span-12">
                    <label
                      htmlFor="cardNumber"
                      className="text-sm font-normal text-gray-900"
                    >
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full h-11 px-4 pl-15 text-base text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                        {...register("cardNumber", {
                          required: "Card Number is required",
                          pattern: {
                            value: /^[0-9\s-]+$/,
                            message:
                              "Card Number can only contain numbers, spaces, or dashes",
                          },
                          minLength: {
                            value: 16,
                            message: "Card Number must be at least 16 digits",
                          },
                          maxLength: {
                            value: 19,
                            message: "Card Number cannot exceed 19 digits",
                          },
                        })}
                        placeholder="Card Number"
                      />
                      <div className="absolute top-[55%] left-4.5 pr-3 -translate-y-1/2 text-[#FF6636] border-r-2 border-[#E9EAF0]">
                        <CreditCardIcon width={20} height={20} />
                      </div>
                    </div>
                    {errors.cardNumber && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.cardNumber.message}
                      </p>
                    )}
                  </div>
                  {/* Expiry Date */}
                  <div className="col-span-12 lg:col-span-6">
                    <label
                      htmlFor="expiryDate"
                      className="text-sm font-normal text-gray-900"
                    >
                      MM / YY
                    </label>
                    <input
                      type="text"
                      className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                      {...register("expiryDate", {
                        required: "Expiry Date is required",
                        pattern: {
                          value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                          message: "Expiry Date must be in MM/YY format",
                        },
                        minLength: {
                          value: 5,
                          message: "Expiry Date must be at least 5 characters",
                        },
                        maxLength: {
                          value: 5,
                          message: "Expiry Date cannot exceed 5 characters",
                        },
                      })}
                      placeholder="MM / YY"
                    />
                    {errors.expiryDate && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.expiryDate.message}
                      </p>
                    )}
                  </div>
                  {/* CVV */}
                  <div className="col-span-12 lg:col-span-6">
                    <label
                      htmlFor="cvv"
                      className="text-sm font-normal text-gray-900"
                    >
                      CVC
                    </label>
                    <input
                      type="text"
                      className="w-full h-11 text-base px-4 text-gray-500 border border-[#E9EAF0] placeholder:text-base mt-1.5 outline-[#FF6636]"
                      {...register("cvv", {
                        required: "CVV is required",
                        minLength: {
                          value: 3,
                          message: "CVV must be at least 3 characters",
                        },
                        maxLength: {
                          value: 4,
                          message: "CVV cannot exceed 4 characters",
                        },
                        pattern: {
                          value: /^[0-9]+$/,
                          message: "CVV must be a number",
                        },
                      })}
                      placeholder="Security Code"
                    />
                    {errors.cvv && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.cvv.message}
                      </p>
                    )}
                  </div>
                  {/* agree to terms */}
                  <div className="col-span-12 pt-2">
                    <div className="space-y-3">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          {...register("terms", {
                            required:
                              "Please agree to the terms and conditions",
                          })}
                          className="hidden!"
                        />

                        {/* Custom checkbox */}
                        <div
                          className={`w-5.5 h-5.5 border shrink-0 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                            watch("terms")
                              ? "bg-[#FF6636] border-[#FF6636]"
                              : "bg-transparent border-[#E9EAF0]"
                          }`}
                        >
                          {watch("terms") && (
                            <span className="text-white">
                              <CheckIcon />
                            </span>
                          )}
                        </div>

                        <span className="text-sm text-gray-700">
                          Remember this card, save it on my card list
                        </span>
                      </label>
                      {errors.terms && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.terms.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:max-w-134 mx-auto xl:ml-auto xl:me-0 h-fit border border-[#E9EAF0] p-4 md:p-6 space-y-6">
            <div className="space-y-3.5">
              <h3 className="text-lg font-medium text-gray-900">Course</h3>
              <div className="flex items-center gap-3">
                <div className="relative w-25 h-18.75 overflow-hidden">
                  <Image
                    src={giftCourse.image}
                    alt={giftCourse.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex items-center justify-between w-full">
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <span className="flex items-center gap-1.5 text-xs text-gray-400">
                        Course by:
                        <span className="text-xs text-gray-700">
                          Courtney Henry
                        </span>
                      </span>
                      <h3 className="text-sm text-gray-900 line-clamp-1">
                        {giftCourse.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#FF6636] font-medium">
                      {giftCourse.price}
                    </p>
                  </div>
                  <button
                    onClick={handleRemove}
                    className="text-gray-500 duration-300 ease-linear hover:text-gray-900 shrink-0"
                  >
                    <CrossCircleIcon />
                  </button>
                </div>
              </div>
            </div>
            {/* divider */}
            <div className="border-b border-[#E9EAF0] -mx-6"></div>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Order Summery
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Subtotal</span>
                  <span className="text-sm font-medium text-gray-900">
                    ${subtotal.toFixed(2)} USD
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Coupon Discount</span>
                  <span className="text-sm font-medium text-gray-900">
                    {couponDiscountPercentage}%
                  </span>
                </li>
                <div className="border-b border-[#E9EAF0]"></div>
                <li className="flex items-center justify-between">
                  <span className="text-base text-gray-900">Total:</span>
                  <span className="text-2xl font-semibold text-gray-900">
                    ${total.toFixed(2)} USD
                  </span>
                </li>
              </ul>
            </div>
            <button
              onClick={handleCheckout}
              className="px-6 py-3.5 w-full border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
            >
              Complete Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
