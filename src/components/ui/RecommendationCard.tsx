"use client";

import Image from "next/image";
import { ShoppingCart, Star } from "lucide-react";
import "@/styles/main.css";
import Link from "next/link";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { useTranslations, useLocale } from "next-intl";
import "@/styles/product-grid.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/ui/Spinner";

interface RecommendationCardProps {
  title: string;
  image: string;
  rating: number;
  price: string;
  id: number;
}

export function RecommendationCard({
  title,
  image,
  rating,
  price,
  id,
}: RecommendationCardProps) {
  const fullStars = Math.round(rating);
  const locale = useLocale();
  const t = useTranslations("Basket");
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  const handleAddToBasket = () => {
    const basketCookie = Cookies.get("basket");
    let basketList: number[] = [];
    if (basketCookie) {
      try {
        basketList = JSON.parse(basketCookie) as number[];
      } catch {
        basketList = [];
      }
    }

    if (!basketList.includes(id)) {
      basketList.push(id);
      Cookies.set("basket", JSON.stringify(basketList), {
        expires: 7,
        path: "/",
      });
      Swal.fire({
        title: t("Added to basket!"),
        icon: "success",
        confirmButtonText: "OK",
      });
    } else {
      Swal.fire({
        title: t("The product is already in basket"),
        icon: "info",
        confirmButtonText: "OK",
      });
    }
  };

  const handleClick = () => {
    setIsNavigating(true);
    router.push(`/${locale}/products/${id}`);
  };
  return (
    <div
      className="recommendation-card"
      style={{ cursor: "pointer" }}
      onClick={handleClick}
    >
      {isNavigating ? (
        <div style={{ paddingTop: "150px", paddingBottom: "50px" }}>
          <Spinner size="small" />
        </div>
      ) : (
        <>
          <Image
            className="recommendation-image"
            src={image || "/default-product.png"}
            alt={title}
            width={310}
            height={310}
          />
          <div>
            <p className="recommendation-title">{title}</p>

            <div className="recommendation-rating">
              <span className="recommendation-rating-number">
                {rating.toFixed(1)}
              </span>
              <div className="recommendation-stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={19}
                    strokeWidth={1}
                    color={i < fullStars ? "#FACC15" : "#d1d5db"}
                    fill={i < fullStars ? "#FACC15" : "none"}
                  />
                ))}
              </div>
            </div>

            <div className="recommendation-footer">
              <p className="recommendation-price">{price}</p>
              <button
                className="cart-button"
                onClick={(e) => {
                  e.stopPropagation(); // чтобы клик по кнопке не триггерил переход
                  handleAddToBasket();
                }}
              >
                <ShoppingCart size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
