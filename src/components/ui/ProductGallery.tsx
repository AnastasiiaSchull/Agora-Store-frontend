"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import "@/styles/product-gallery.css";
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function ProductGallery({
  images,
  onSelectImage,
}: {
  images: string[];
  onSelectImage: (img: string) => void;
}) {
  return (
    <div className="product-gallery">
      <Swiper
        spaceBetween={-70}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        navigation
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        className="product-swiper"
      >
         {Array.isArray(images) && images.length > 0
          ? images.map((img, index) => {
              const imageSrc = img.startsWith("http")
                ? img
                : `${baseUrl}${img}`;

              return (
                <SwiperSlide key={index}>
                  <div className="slide-image-wrapper">
                    <img
                      src={imageSrc}
                      alt={`Product image ${index + 1}`}
                      width={90}
                      height={90}
                      className="gallery-image"
                      onClick={() => onSelectImage(img)}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                </SwiperSlide>
              );
            })
          : Array.from({ length: 5 }).map((_, i) => (
              <SwiperSlide key={i}>
                <div className="slide-image-wrapper">
                  <Image
                    src="/default-product.png"
                    alt="Default product image"
                    width={90}
                    height={90}
                    className="gallery-image"
                  />
                </div>
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  );
}
