"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import "@/styles/product-gallery.css";

export default function ProductGallery({ images }: { images: string[] }) {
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
        {Array.isArray(images) && images.length > 0 ? 
        images.map((img, index) => (
          <SwiperSlide key={index}>
            <Image
              src={img}
              alt={`Product image ${index + 1}`}
              width={90}
              height={90}
              className="gallery-image"
            />
          </SwiperSlide>
        ))
 : 
  Array.from({ length: 5 }).map((_, i) => (
  <SwiperSlide  key={i}>
    <Image
      src="/default-product.png"
      alt="Default product image"
      width={90}
      height={90}
      className="gallery-image"
    />
  </SwiperSlide>
))}
      </Swiper>
    </div>
  );
}
