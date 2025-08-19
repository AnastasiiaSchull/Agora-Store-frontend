"use client";

import { Product } from "@/types/product";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Footer } from "@/components/ui/Footer";
import ProductGallery from "@/components/ui/ProductGallery";
import SimilarProductsGrid from "./SimilarProductsGrid";
import { useEffect, useState } from "react";
import Spinner from "@/components/ui/Spinner";
import { Star } from "lucide-react";
import Swal from "sweetalert2";
import { addProductToWishlist } from "@/services/wishlist-service";
import "@/styles/product-details.css";
import CustomWishlistSelect from "./CustomWishlistSelect";
import { Wishlist } from "@/types/wishlist";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import LayoutWrapper from "@/components/ui/LayoutWrapper";
import api from "@/utils/axios";

type DeliveryOption = {
  id: number;
  type: string;
  price: number;
  estimatedDays: number;
};

export default function ProductDetailsClient({
  product,
  similar,
  wishlists,
  customerId,
}: {
  product: Product;
  similar: Product[];
  wishlists: Wishlist[];
  customerId: number | null;
}) {
  const t = useTranslations("ProductDetails");
  const locale = useLocale();
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
  const [isLoadingDelivery, setIsLoadingDelivery] = useState(true);
  const [selectedWishlistId, setSelectedWishlistId] = useState<number | null>(
    null
  );
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

  const buildSrc = (u?: string) => {
    if (!u) return "/default-product.png"; 
    if (u.startsWith("http")) return u; 
    if (!baseUrl) return u; 
    return `${baseUrl}${u}`;
  };

  const [selectedImage, setSelectedImage] = useState<string>(
    buildSrc(product.imagePath || product.imagesUrls?.[0])
  );

  const router = useRouter();
  console.log("Store:", product.store);
  console.log("Seller:", product.sellerId);

  useEffect(() => {
    const fetchDeliveryOptions = async () => {
      if (!product.sellerId) return;

      setIsLoadingDelivery(true);

      try {
        const res = await api.get(
          `/api/delivery-options/by-store-id/${product.store?.id}`
        );

        const data = await res.data;
        setDeliveryOptions(data);
      } catch (err) {
        console.error("Failed to fetch delivery options", err);
      } finally {
        setIsLoadingDelivery(false); // завершение загрузки
      }
    };

    fetchDeliveryOptions();
  }, [product.store?.id]);

  const groupedDeliveryOptions: { [key: string]: DeliveryOption | undefined } =
    {
      standard: undefined,
      express: undefined,
      sameday: undefined,
    };

  deliveryOptions.forEach((opt) => {
    const key = opt.type.toLowerCase();
    if (!groupedDeliveryOptions[key]) {
      groupedDeliveryOptions[key] = opt;
    }
  });

  function getEstimatedDate(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);

    const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
    const dayMonth = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
    });

    return `${weekday}, ${dayMonth}`;
  }

  const handleWishlistSelect = async (wishlistId: number) => {
    setSelectedWishlistId(wishlistId);
    try {
      const res = await api.post(
        `/api/Wishlist/${wishlistId}/add-product/${product.id}`
      );

      if (res.status === 200) {
        await Swal.fire({
          title: t("Product added"),
          text: `${product.name} ${t("has been added to your wishlist")}`,
          icon: "success",
          confirmButtonText: "OK",
        });
      } else {
        throw new Error("Failed to add product");
      }
    } catch (err) {
      console.error("Ошибка при добавлении в вишлист:", err);
      await Swal.fire({
        title: t("Error"),
        text: t("Failed to add product to wishlist"),
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleAddToBasket = (productId: number) => {
    const basketCookie = Cookies.get("basket");
    let basketList: number[] = [];

    if (basketCookie) {
      try {
        basketList = JSON.parse(basketCookie);
      } catch {
        basketList = [];
      }
    }

    if (!basketList.includes(productId)) {
      basketList.push(productId);
      Cookies.set("basket", JSON.stringify(basketList), {
        expires: 7,
        path: "/",
      });

      Swal.fire({
        title: "Product added to basket!",
        icon: "success",
        confirmButtonText: "OK",
      });
    } else {
      Swal.fire({
        title: "Product is already in basket",
        icon: "info",
        confirmButtonText: "OK",
      });
    }
  };

  const handleBuyNow = () => {
    if (!customerId) {
      Swal.fire({
        title: "You need to log in",
        text: "Please log in to proceed with your purchase.",
        icon: "warning",
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          router.push(`/${locale}/login`);
        }
      });
      return;
    }

    const productId = product.id;
    const quantity = 1;
    const deliveryOption = deliveryOptions[0];

    if (!deliveryOption) {
      Swal.fire({
        title: t("Please select a delivery option"),
        icon: "info",
        confirmButtonText: "OK",
      });
      return;
    }

    const checkoutData = [
      {
        productId: productId,
        quantity: quantity,
        deliveryOptionId: deliveryOption.id,
        deliveryPrice: deliveryOption.price,
      },
    ];

    sessionStorage.setItem("checkoutProducts", JSON.stringify(checkoutData));
    router.push(`/${locale}/checkout/address`);
  };

  return (
    <LayoutWrapper>
      <div>
        {/* <Navbar /> */}

        <div className="product-details-wrapper">
          <div className="product-details-container">
            <div className="product-left">
              <div className="product-main-image">
                <img
                  src={
                    selectedImage?.startsWith("http")
                      ? selectedImage
                      : `${baseUrl}${selectedImage}`
                  }
                  alt={product.name ?? "Product"}
                  width={500}
                  height={500}
                  style={{
                    objectFit: "contain",
                    maxWidth: "100%",
                    height: "auto",
                  }}
                />
              </div>

              <ProductGallery
                images={product.imagesUrls || []}
                onSelectImage={setSelectedImage}
              />
            </div>

            <div className="detail-product-info">
              <h1 className="title">{product.name}</h1>

              {product.store?.id && (
                <Link
                  href={`/${locale}/store/${product.store.id}`}
                  className="visit-store-link"
                >
                  {t("visitStore")}
                </Link>
              )}
              <p
                className="rating"
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <span>{product.rating.toFixed(1)}</span>
                <Star
                  size={20}
                  strokeWidth={0}
                  color="#FACC15"
                  fill="#FACC15"
                />
                <Link href={`/${locale}/products/${product.id}/reviews`}>
                  <span style={{ color: "#0000EE" }}>
                    ({product.reviewCount} reviews)
                  </span>
                </Link>
              </p>

              {product.discountedPrice ? (
                <p className="price">
                  <span className="old-price">${product.price.toFixed(2)}</span>{" "}
                  <span className="discounted-price" style={{ color: "red" }}>
                    ${product.discountedPrice.toFixed(2)}
                  </span>
                </p>
              ) : (
                <p className="price">${product.price.toFixed(2)}</p>
              )}

              <div className="product-actions">
                <button
                  className="detail-btn"
                  onClick={() => handleAddToBasket(product.id)}
                >
                  {t("addToBasket")}
                </button>

                <button className="detail-btn" onClick={handleBuyNow}>
                  {t("buyNow")}
                </button>
              </div>

              {customerId !== null && (
                <CustomWishlistSelect
                  wishlists={wishlists}
                  onSelect={handleWishlistSelect}
                  customerId={customerId}
                />
              )}

              <div className="product-delivery">
                <strong>{t("delivery")}</strong>

                {isLoadingDelivery ? (
                  <div className="spinner-inline-left">
                    <Spinner size="small" />
                  </div>
                ) : (
                  <>
                    {groupedDeliveryOptions.standard && (
                      <p>
                        {t("deliveryType.standard")}:{" "}
                        {getEstimatedDate(
                          groupedDeliveryOptions.standard.estimatedDays
                        )}
                      </p>
                    )}
                    {groupedDeliveryOptions.express && (
                      <p>
                        {t("deliveryType.express")}:{" "}
                        {getEstimatedDate(
                          groupedDeliveryOptions.express.estimatedDays
                        )}
                      </p>
                    )}
                    {groupedDeliveryOptions.sameday && (
                      <p>
                        {t("or")} {t("deliveryType.sameday")}:{" "}
                        {getEstimatedDate(
                          groupedDeliveryOptions.sameday.estimatedDays
                        )}
                      </p>
                    )}
                  </>
                )}
                <br></br>
                <hr></hr>
              </div>

              <div className="product-description">
                <h2 className="about-title">{t("aboutThisItem")}</h2>
                <ul>
                  {product.description?.split("•").map((line, index) => (
                    <li key={index}>{line.trim()}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="similar-products-section">
            <SimilarProductsGrid products={similar} />
          </div>
        </div>

        <Footer />
      </div>
    </LayoutWrapper>
  );
}
