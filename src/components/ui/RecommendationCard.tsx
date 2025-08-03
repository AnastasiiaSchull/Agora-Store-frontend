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
import type { Product } from "@/types/product";
import { Discount } from "@/types/admin-profile";

interface RecommendationCardProps {
  title: string;
  image: string;
  rating: number;
  price: string;
  id: number;
  product?: Product;
  discount?: Discount | null;
}

export function RecommendationCard({
  title,
  image,
  rating,
  price,
  id,
  product,
  discount,
}: RecommendationCardProps) {
  const fullStars = Math.round(rating);
  const locale = useLocale();
  const t = useTranslations("Basket");
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const discountName = discount?.name ?? null;
  const discountPercentage = discount?.percentage ?? null;
  const [isReviewLoading, setIsReviewLoading] = useState(false);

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
      {/*  бейдж скидки */}
      {discountPercentage !== null && (
        <div className="discount-badge-wrapper">
          <div className="discount-badge">
            -{discountPercentage}% <span className="discount-type"></span>
          </div>
          {discountName && <div className="custom-tooltip">{discountName}</div>}
        </div>
      )}
      {isNavigating ? (
        <div style={{ paddingTop: "150px", paddingBottom: "50px" }}>
          <Spinner size="small" />
        </div>
      ) : (
        <>
          <img
            className="recommendation-image"
            src={image || "/default-product.png"}
            alt={title}
            width={310}
            height={310}
            style={{ objectFit: "contain" }}
          />
          <div>
            <p className="recommendation-title">{title}</p>

            <div
              className="recommendation-rating"
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
              onClick={(e) => {
                e.stopPropagation(); // чтобы не переходить в карточку товара
                setIsReviewLoading(true);
                router.push(`/${locale}/products/${id}/reviews`);
              }}
            >
              {isReviewLoading ? (
                <div
                  style={{
                    textAlign: "center",
                    width: "100%",
                  }}
                >
                  <Spinner size="small" />
                </div>
              ) : (
                <>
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
                </>
              )}
            </div>

            <div className="recommendation-footer">
              {/* цены со скидкой, если есть */}
              {product && discountPercentage ? (
                <div className="price-wrapper">
                  <span className="old-price">${product.price.toFixed(2)}</span>
                  <span className="new-price">
                    ${product.discountedPrice?.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="new-price">{price}</span>
              )}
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
