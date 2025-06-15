import React from "react";
import "@/styles/shopping-list.css";
import { Product } from "@/types/product";
import { useTranslations } from "next-intl";
import StarRating from "@/components/ui/StarRating";

type ShoppingListItemProps = {
  products: Product[];
  wishlist: Wishlist;
};

export default function ShoppingListItem({ products, wishlist }: ShoppingListItemProps) {
  const productWishlists = wishlist?.productWishlists ?? [];
  const t = useTranslations("ShoppingList");

  return (
    <div className="shopping-items">
      {products.map((product) => {
        console.log("Image src:", product.imagePath || product.imagesUrls?.[0]);
        console.log("Product:", product);
        const pw = productWishlists.find(pw => pw.productId === product.id);
        const dateAdded = pw?.dateAdded ? new Date(pw.dateAdded).toLocaleDateString() : null;

        return (
          <div key={product.id} className="product-card">
            <img
              src={product.imagePath}
              alt={product.name || "Product image"}
              className="product-image"
            />
            <div className="product-info">
              <a href="#" className="product-name link">
                {product.name} {product.description}
              </a>

              {product.store?.name && (
                <div className="product-seller">{t("by")} {product.store.name}</div>
              )}
              <StarRating rating={product.rating} />

              {product.price && (
                <div className="product-price">${product.price.toFixed(2)}</div>
              )}

              {dateAdded && (
                <div className="product-date-added">
                  {t("itemAdded")}: {dateAdded}
                </div>
              )}

              <div className="product-actions">
                <button className="btn">Add to Basket</button>
                <button className="btn btn-secondary">Delete</button>
                <button className="btn btn-secondary">Share</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
