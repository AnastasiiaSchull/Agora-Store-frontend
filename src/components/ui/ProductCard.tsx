"use client";

import Image from "next/image";
import { ShoppingCart, Star, StarOff } from "lucide-react";
import type { Product } from "@/types/product";
import "@/styles/product-grid.css";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import Spinner from "@/components/ui/Spinner";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const rating = Math.round(product.rating);
  const locale = useLocale();
  const t = useTranslations("Basket");
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();

  const handleAddToBasket = (productId: number) => {
    const basketCookie = Cookies.get("basket");
    let basketList: number[] = [];
    if (basketCookie) {
      try {
        basketList = JSON.parse(basketCookie) as number[];
      } catch (error) {
        console.error("Failed to parse basket cookie:", error);
        basketList = [];
      }
    }
    console.log(basketList);
    if (!basketList.includes(productId)) {
      basketList.push(productId);
    } else {
      Swal.fire({
        title: `${t("The products is already in basket")}`,
        icon: "info",
        confirmButtonText: "OK",
      });
      return;
    }

    Cookies.set("basket", JSON.stringify(basketList), {
      expires: 7,
      path: "/",
    });

    Swal.fire({
      title: `${t("Added to basket!")}`,
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  return (
    <div className="product-card">
      <div
        className="product-image"
        onClick={() => {
          setIsNavigating(true);
          router.push(`/${locale}/products/${product.id}`);
        }}
        style={{ cursor: "pointer" }}
      >
        <div className="product-img">
          {isNavigating ? (
            <div style={{ paddingTop: "150px", paddingBottom: "50px" }}>
              <Spinner size="small" />
            </div>
          ) : (
            <Image
              src={product.imagePath || "/default-product.png"}
              alt={product.name || "photo"}
              fill
              style={{ objectFit: "contain" }}
            />
          )}
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <div className="product-rating">
          <span>{product.rating.toFixed(1)}</span>
          {[...Array(5)].map((_, i) =>
            i < rating ? (
              <Star
                key={i}
                size={18}
                strokeWidth={1}
                color="#FACC15"
                fill="#FACC15"
              />
            ) : (
              <Star
                key={i}
                strokeWidth={1}
                fill="none"
                size={18}
                color="#d1d5db"
              />
            )
          )}
        </div>
      </div>

      <div className="product-footer">
        <p className="product-price">${product.price}</p>
        <button
          className="cart-button"
          onClick={() => handleAddToBasket(product.id)}
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
}
