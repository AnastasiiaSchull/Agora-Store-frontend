import { useEffect, useState, useRef } from "react";

export function useIsMobile(threshold: number = 768): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const initialRef = useRef<boolean | null>(null);

  useEffect(() => {
    const checkIsMobile = () => {
      const current = window.innerWidth <= threshold;

      // если это 1е срабатывание — сохранить значение
      if (initialRef.current === null) {
        initialRef.current = current;
        setIsMobile(current);
        return;
      }

      // если значение отличается от изначального то перезагрузить
      if (initialRef.current !== current) {
        window.location.reload();
      } else {
        setIsMobile(current);
      }
    };

    checkIsMobile();

    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, [threshold]);

  return isMobile;
}
