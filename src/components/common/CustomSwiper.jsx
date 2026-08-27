"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const DEFAULT_BREAKPOINTS = {
  576: { slidesPerView: 2, spaceBetween: 20 },
  768: { slidesPerView: 3, spaceBetween: 24 },
  1200: { slidesPerView: 5, spaceBetween: 24 },
  1400: { slidesPerView: 6, spaceBetween: 24 },
};

export default function CustomSwiper({
  items = [],
  renderItem,
  breakpoints,
  slidesPerView = 2,
  spaceBetween = 24,
  speed = 900,
  loop = true,
  pagination = true,
  autoplay = false,
  className = "",
  prevBtnRef,
  nextBtnRef,
  ...swiperOptions
}) {
  const swiperRef = useRef(null);

  // Expose external ref control if provided
  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  if (prevBtnRef) prevBtnRef.current = handlePrev;
  if (nextBtnRef) nextBtnRef.current = handleNext;

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation={false}
      pagination={pagination ? { clickable: true } : false}
      speed={speed}
      autoplay={
        autoplay
          ? typeof autoplay === "object"
            ? autoplay
            : { delay: 1500, disableOnInteraction: false }
          : false
      }
      className={className}
      loop={loop}
      onSwiper={(swiper) => (swiperRef.current = swiper)}
      breakpoints={breakpoints ?? DEFAULT_BREAKPOINTS}
      {...swiperOptions}
    >
      {items.map((item, index) => (
        <SwiperSlide key={item.id ?? index} className="h-auto!">
          {renderItem(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
