"use client";

//необходимо подключить библиотеку Swiper для реализации карусели (npm install swiper)
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // базовые стили Swiper
import "swiper/css/navigation"; // стили для стрелок
import { Navigation, Autoplay } from "swiper/modules";
import "@/styles/main.css";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Spinner from "@/components/ui/Spinner";
import { useState } from "react";
import "@/styles/spinner.css";

export function Hero() {
  
  // массив с названиями файлов
  const images = Array.from({ length: 6 }, (_, i) => `hero${i + 1}.png`);
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const locale = useLocale();

  const handleClick = (index: number) => {
  if (index === 0) {
    setIsLoading(true);
    setTimeout(() => {
      router.push(`/${locale}/products/search?query=kitchen`);
    }, 200); // время для отображения спиннера
  }
};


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
            <div style={{ position: "relative" }}>
              {isLoading && index === 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 10,
                    paddingBottom: "100px",
                  }}
                >
                  <Spinner size="medium" />
                </div>
              )}
            <img
              src={`${baseUrl}/images/hero/${img}`}
              alt={`Banner ${index + 1}`}
              className="hero-image"
              onClick={() => handleClick(index)}
              style={{ cursor: index === 0 ? "pointer" : "default" }}
            />
             </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
       
  );
}
