"use client";
import FormInput from "@/components/common/FormInput";
import SectionTitle from "@/components/common/SectionTitle";
import { CheckIcon, CreditCardIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import { validationRules } from "@/lib/validationRules ";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

const page = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const giftCourse = useSelector((state) => state.cart.giftCourse);

  const displayItems =
    cartItems.length > 0 ? cartItems : giftCourse ? [giftCourse] : [];

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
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
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    if (typeof priceStr === "number") return priceStr;
    const cleaned = String(priceStr).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const subtotal = displayItems.reduce(
    (sum, item) => sum + parsePrice(item.price),
    0,
  );
  const couponDiscountPercentage = displayItems.length > 0 ? 8 : 0;
  const discountAmount = (subtotal * couponDiscountPercentage) / 100;
  const total = subtotal - discountAmount;

  const totalprice = [
    { label: "Subtotal", price: `$${subtotal.toFixed(2)} USD` },
    { label: "Coupon Discount", price: `${couponDiscountPercentage}%` },
  ];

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
        title="Checkout"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Shoping Cart", href: ROUTES.SHOPPING_CART },
          { label: "Checkout", href: ROUTES.CHECKOUT },
        ]}
      />
      {displayItems.length === 0 ? (
        <div className="container py-10 xl:py-20 text-center">
          <p className="text-lg text-[#6c757d]">
            Your cart is empty.{" "}
            <Link
              href={ROUTES.COURSES}
              className="text-[#564FFD] font-medium duration-300 ease-linear hover:text-[#FF6636]"
            >
              Go Back Courses
            </Link>
          </p>
        </div>
      ) : (
        <div className="container grid grid-cols-12 py-12 lg:py-20 gap-6 xl:gap-0">
          <div className="col-span-12 lg:col-span-6 space-y-8">
            <h2 className="text-xl md:text-2xl xl:text-3xl text-gray-900 font-semibold capitalize">
              Payment Method
            </h2>
            {/* payment method */}
            <div className="space-y-4">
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
                  <FormInput
                    label="Name"
                    name="name"
                    placeholder="Name on card"
                    register={register}
                    errors={errors}
                    validation={validationRules.name}
                    className="col-span-12"
                  />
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
                        {...register("cardNumber", validationRules.cardNumber)}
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
                  <FormInput
                    label="MM / YY"
                    name="expiryDate"
                    placeholder="MM / YY"
                    register={register}
                    errors={errors}
                    validation={validationRules.expiryDate}
                    className="col-span-12 lg:col-span-6"
                  />
                  {/* CVV */}
                  <FormInput
                    label="CVC"
                    name="cvv"
                    placeholder="Security Code"
                    register={register}
                    errors={errors}
                    validation={validationRules.cvv}
                    className="col-span-12 lg:col-span-6"
                  />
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
              <h3 className="text-lg font-medium text-gray-900">
                Course ({displayItems.length})
              </h3>

              {displayItems.map((cart) => (
                <div key={cart.id} className="flex items-center gap-3">
                  <div className="relative w-25 h-18.75 overflow-hidden">
                    <Image
                      src={cart.image}
                      alt={cart.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <span className="flex items-center gap-1.5 text-xs text-gray-400">
                        Course by:
                        <span className="text-xs text-gray-700">
                          Courtney Henry
                        </span>
                      </span>
                      <h3 className="text-sm text-gray-900 line-clamp-1">
                        {cart.title}
                      </h3>
                    </div>
                    <p className="text-[#FF6636] text-sm font-medium">
                      {cart.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {/* divider */}
            <div className="border-b border-[#E9EAF0] -mx-6"></div>
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">
                Order Summery
              </h3>
              <ul className="space-y-4">
                {totalprice.map((item, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm font-medium text-gray-900">
                      {item.price}
                    </span>
                  </li>
                ))}
                <div className="border-b border-[#E9EAF0]"></div>
                <li className="flex items-center justify-between">
                  <span className="text-base text-gray-900">Total:</span>
                  <span className="text-2xl font-semibold text-gray-900">
                    ${total.toFixed(2)} USD
                  </span>
                </li>
              </ul>
            </div>
            <button className="px-6 py-3.5 w-full border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]">
              Complete Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
