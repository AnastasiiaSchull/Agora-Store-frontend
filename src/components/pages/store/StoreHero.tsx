"use client";

import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import {Navigation} from "swiper/modules";
import "@/styles/store.css";

export function StoreHero() {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    return (
        <section className="store-hero">
            <Swiper
                modules={[Navigation]}
                navigation
                loop={true}
                slidesPerView={1}
            >
                <SwiperSlide>
                    <img src={`${baseUrl}/images/store-hero/store-hero.jpg`} alt="Store Banner"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={`${baseUrl}/images/store-hero/store-hero1.jpg`} alt="Store Banner 1"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={`${baseUrl}/images/store-hero/store-hero2.jpg`} alt="Store Banner 2"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={`${baseUrl}/images/store-hero/store-hero3.jpg`} alt="Store Banner 3"/>
                </SwiperSlide>
            </Swiper>
        </section>
    );
}
