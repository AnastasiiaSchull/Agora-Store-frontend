"use client";

import { ShoppingCart, Star, StarOff } from "lucide-react";
import type { Product } from "@/types/product";
import "@/styles/product-grid.css";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import Spinner from "@/components/ui/Spinner";
import { useEffect, useState } from "react";
import { fetchDiscounts } from "@/services/admin-profile";
import api from "@/utils/axios";
import { Discount } from "@/types/admin-profile";

export function ProductCard({ product }: { product: Product }) {
  console.log("ProductCard data:", product);
  const [discountName, setDiscountName] = useState<string | null>(null);
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    async function load() {
      const res = await api.get("/api/discount");
      const discounts: Discount[] = res.data;
      const matched =
        discounts.find((d) => d.products?.some((p) => p.id === product.id)) ??
        discounts.find((d) =>
          d.subcategories?.some((s) => s.id === product.subcategoryId)
        ) ??
        discounts.find((d) =>
          d.categories?.some((c) => c.id === product.categoryId)
        ) ??
        discounts.find((d) =>
          d.brands?.some((b) => b.id === product.brandId)
        ) ??
        discounts.find((d) => d.allProducts);

      setDiscountName(matched?.name ?? null);
    }

    load();
  }, [product]);

  const rating = Math.round(product.rating);
  const locale = useLocale();
  const t = useTranslations("Basket");
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  const [isReviewLoading, setIsReviewLoading] = useState(false);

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
  const discountPercentage =
    product.discountedPrice && product.discountedPrice < product.price
      ? Math.round(
          ((product.price - product.discountedPrice) / product.price) * 100
        )
      : null;

  return (
    <div className="product-card-grid">
      <div className="discount-badge-wrapper">
        <div className="discount-badge">
          -{discountPercentage}%<span className="discount-type"></span>
        </div>
        {discountName && <div className="custom-tooltip">{discountName}</div>}
      </div>

      <div
        className="product-image-grid"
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
            // <Image
            //   src={product.imagePath || "/default-product.png"}
            //   alt={product.name || "photo"}
            //   fill
            //   style={{ objectFit: "contain" }}
            // />
            <img
              src={
                product.imagePath?.startsWith("http")
                  ? product.imagePath
                  : `${baseUrl}${product.imagePath}`
              }
              alt={product.name || "photo"}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
            />
          )}
        </div>
      </div>
      <div className="product-info-grid">
        <h3 className="product-title-grid">{product.name}</h3>
        <div className="product-rating-grid">
          <div
            className="product-rating-grid"
            style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
            onClick={() => {
              setIsReviewLoading(true);
              router.push(`/${locale}/products/${product.id}/reviews`);
            }}
          >
            {isReviewLoading ? (
              <div
                style={{
                  textAlign: "center",
                  paddingLeft: "90px",
                  width: "100%",
                }}
              >
                <Spinner size="small" />
              </div>
            ) : (
              <>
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
                {/* <span
                  style={{
                    marginLeft: "4px",
                    fontSize: "13px",
                    color: "#0000EE",
                  }}
                >
                  ({product.reviewCount} reviews)
                </span> */}
              </>
            )}
          </div>
        </div>
      </div>
      <div className="product-footer-grid">
        {discountPercentage ? (
          <div className="price-wrapper">
            <span className="old-price">${product.price.toFixed(2)}</span>
            <span className="new-price">
              ${product.discountedPrice?.toFixed(2)}
            </span>
          </div>
        ) : (
          <span className="new-price">${product.price.toFixed(2)}</span>
        )}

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
