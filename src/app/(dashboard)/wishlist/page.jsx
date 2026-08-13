"use client";
import { HeartIcon, StarIcon } from "@/components/svg/Icons";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ROUTES from "@/constants/routes";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlistItem } from "@/redux/services/wishlistSlice";
import { toast } from "react-toastify";
import { addToCart } from "@/redux/services/cartSlice";

const Page = () => {
  const router = useRouter();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();

  const handleRemoveFromWishlist = (item) => {
    dispatch(toggleWishlistItem(item));
    toast.success("Course removed from wishlist");
  };

  const handleAddToCart = (item, isBuyNow = false) => {
    const payload = {
      ...item,
      quantity: 1,
    };
    dispatch(addToCart(payload));
    toast.success("Course added to cart");
    if (isBuyNow) {
      setTimeout(() => router.push(ROUTES.SHOPPING_CART), 2000);
    }
  };

  const tableheaders = [
    {
      title: "Course",
      width: "w-160",
    },
    {
      title: "Prices",
      width: "w-50",
    },
    {
      title: "Action",
      width: "w-106",
    },
  ];
  return (
    <div className="container pb-12 lg:pb-20">
      <div className="space-y-10 sm:-mx-3">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Wishlist{" "}
            <span className="font-normal">
              ({String(wishlistItems.length).padStart(2, "0")})
            </span>
          </h2>
        </div>
        {wishlistItems.length === 0 ? (
          <div className="py-6 text-center text-gray-600 space-y-2">
            <p className="text-lg font-semibold text-gray-900">
              Your wishlist is empty.
            </p>
            <p className="text-sm mt-1 max-w-150 mx-auto">
              Looks like you haven't added anything yet. Start exploring and
              save courses you love!
            </p>
          </div>
        ) : (
          /* wishlist tabel */
          <div className="overflow-x-auto">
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
                {wishlistItems.map((item) => (
                  <tr
                    key={item.id}
                    className="py-6 border-b border-[#E9EAF0] last:border-none"
                  >
                    <td className="w-160">
                      <div className="flex items-center gap-5">
                        <div className="relative w-40 h-30 overflow-hidden shrink-0">
                          <Image src={item.image} alt={item.title} fill />
                        </div>
                        <div className="flex flex-col justify-between self-stretch">
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-[#FD8E1F]">
                              <StarIcon width={20} height={20} />
                              <span className="text-sm text-gray-900 font-medium mt-0.5">
                                4.7{" "}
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
                              Harry Potter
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
                    <td className="w-106">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleAddToCart(item, true)}
                          className="text-base text-gray-900 bg-[#F5F7FA] w-44 h-12 font-semibold capitalize duration-300 ease-linear hover:text-white hover:bg-[#FF6636]"
                        >
                          buy now
                        </button>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="text-base text-white bg-[#FF6636] w-44 h-12 font-semibold capitalize duration-300 ease-linear hover:text-gray-900 hover:bg-[#F5F7FA]"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => handleRemoveFromWishlist(item)}
                          className="text-[#FF6636] bg-[#FFEEE8] size-12 grid place-items-center"
                        >
                          <HeartIcon fill="#FF6636" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
