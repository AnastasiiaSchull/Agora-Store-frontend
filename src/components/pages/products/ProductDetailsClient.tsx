"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Footer } from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";
import ProductGallery from "@/components/ui/ProductGallery";
import SimilarProductsGrid from "./SimilarProductsGrid";
import "@/styles/product-details.css";

export default function ProductDetailsClient({
  product,
  similar,
}: {
  product: Product;
  similar: Product[];
}) {
  const t = useTranslations("ProductDetails");
  console.log("Store:", product.store);
  return (
    <div>
      <Navbar />

      <div className="product-details-wrapper">
        <div className="product-details-container">
          <div className="product-left">
            <div className="product-main-image">
              <Image
                src={product.imagePath || "/default-product.png"}
                alt={product.name ?? "Product"}
                width={500}
                height={500}
                style={{ objectFit: "contain" }}
              />
            </div>

            <ProductGallery images={product.imagesUrls || []} />
          </div>

          <div className="product-info">
            <h1 className="title">{product.name}</h1>

            {product.store?.name && (
              <Link
                href={`/store/${product.store.name}`}
                className="visit-store-link"
              >
                {t("visitStore")}
              </Link>
            )}

            <p className="rating">
              {product.rating.toFixed(1)} ⭐ ({product.stockQuantity} reviews)
            </p>

            <p className="price">${product.price.toFixed(2)}</p>

            <div className="product-actions">
              <button>{t("addToBasket")}</button>
              <button>{t("buyNow")}</button>
            </div>

            <div className="product-delivery">
              <strong>{t("delivery")}</strong>
              <p>{t("standard")} delivery: Monday, 27 June</p>
              <p>{t("or")} delivery: Thursday, 29 May</p>
            </div>

            <div className="product-description">
              <h2>{t("aboutThisItem")}</h2>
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
  );
}
