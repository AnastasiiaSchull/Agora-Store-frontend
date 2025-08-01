import React from "react";
import "@/styles/shopping-list.css";
import { Product } from "@/types/product";
import { Wishlist } from "@/types/wishlist";
import { useTranslations } from "next-intl";
import StarRating from "@/components/ui/StarRating";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { deleteWishlistItem } from "@/services/wishlist-service";
import { usePathname } from "next/navigation";
import api from "@/utils/axios";

type ShoppingListItemProps = {
  products: Product[];
  wishlist: Wishlist;
};

export default function ShoppingListItem({
  products,
  wishlist,
}: ShoppingListItemProps) {
  const productWishlists = wishlist?.productWishlists ?? [];
  const t = useTranslations("ShoppingList");
  const b = useTranslations("Basket");
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];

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
        title: `${b("The product is already in basket")}`,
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
      title: `${b("Added to basket!")}`,
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  const handleDelete = async (wishlistId: number, productId: number) => {
    const confirmed = await Swal.fire({
      title: t("Are you sure"),
      text: t("This item will be removed from your wishlist"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: t("Yes, delete it"),
      cancelButtonText: t("Cancel"),
    });

    if (confirmed.isConfirmed) {
      try {
        await api.delete(
          `/api/Wishlist/${wishlistId}/remove-product/${productId}`
        );
        Swal.fire(t("Deleted"), t("The item has been removed"), "success").then(
          () => {
            window.location.reload();
          }
        );
      } catch (error) {
        console.error("Error deleting wishlist item:", error);
        Swal.fire(t("Error"), t("Could not delete item"), "error");
      }
    }
  };

  const handleShare = async (productId: number) => {
    const productUrl = `${window.location.origin}/${currentLocale}/products/${productId}`;
    try {
      await navigator.clipboard.writeText(productUrl);
      Swal.fire({
        title: t("Link copied"),
        text: productUrl,
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err) {
      console.error("Failed to copy: ", err);
      Swal.fire({
        title: t("Error"),
        text: t("Could not copy the link"),
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="shopping-items">
      {products.map((product) => {
        console.log("Image src:", product.imagePath || product.imagesUrls?.[0]);
        console.log("Product:", product);
        const pw = productWishlists.find((pw) => pw.productId === product.id);
        // const dateAdded = pw?.dateAdded ? new Date(pw.dateAdded).toLocaleDateString() : null;
        const dateAdded = pw?.dateAdded
          ? new Date(pw.dateAdded).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })
          : null;

        return (
          <div key={product.id} className="product-card">
            <img
              src={product.imagePath}
              alt={product.name || "Product image"}
              className="shopping-list-product-image"
            />
            <div className="product-info">
              <a
                href={`/${currentLocale}/products/${product.id}`}
                className="product-name link"
              >
                {product.name} {product.description}
              </a>

              {product.store?.name && (
                <div className="product-seller">
                  {t("by")} {product.store.name}
                </div>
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
                <button
                  className="btn"
                  onClick={() => handleAddToBasket(product.id)}
                >
                  {t("addToBasket")}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleDelete(wishlist.id, product.id)}
                >
                  {b("Delete")}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => handleShare(product.id)}
                >
                  {b("Share")}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
