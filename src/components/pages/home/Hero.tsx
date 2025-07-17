"use client";

//необходимо подключить библиотеку Swiper для реализации карусели (npm install swiper)
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // базовые стили Swiper
import "swiper/css/navigation"; // стили для стрелок
import { Navigation, Autoplay } from "swiper/modules";
import "@/styles/main.css";

export function Hero() {
  
  // массив с названиями файлов
  const images = Array.from({ length: 6 }, (_, i) => `hero${i + 1}.png`);
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  return (
    <section className="hero">
      <Swiper
        modules={[Navigation]} //, Autoplay]}
        navigation // стрелки
        // autoplay={{ delay: 3000 }} //автопрокрутка
        loop={true}
        slidesPerView={1} //видим 1 слайд за раз
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={`${baseUrl}/images/hero/${img}`}
              alt={`Banner ${index + 1}`}
              className="hero-image"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
       
  );
}
