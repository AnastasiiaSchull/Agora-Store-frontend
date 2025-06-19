"use client";

//необходимо подключить библиотеку Swiper для реализации карусели (npm install swiper)
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // базовые стили Swiper
import "swiper/css/navigation"; // стили для стрелок
import { Navigation, Autoplay } from "swiper/modules";
import "@/styles/main.css";

export function Hero() {
  return (
    <section className="hero">
      <Swiper
        modules={[Navigation]} //, Autoplay]}
        navigation // стрелки
        // autoplay={{ delay: 3000 }} //автопрокрутка
        loop={true}
        slidesPerView={1} //видим 1 слайд за раз
      >
        <SwiperSlide>
          <img src="/hero.jpg" alt="Banner 1" className="hero-image" />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="http://localhost:5193/images/hero/hero.jpg"
            alt="Banner 2"
            className="hero-image"
          />        
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="http://localhost:5193/images/hero/hero1.jpg"
            alt="Banner 3"
            className="hero-image"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="http://localhost:5193/images/hero/hero2.jpg"
            alt="Banner 4"
            className="hero-image"
          />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
