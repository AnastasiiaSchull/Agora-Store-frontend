import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { Wishlist } from "@/types/wishlist";

export default function CustomWishlistSelect({
  wishlists,
  onSelect,
}: {
  wishlists: Wishlist[];
  onSelect: (wishlistId: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("ProductDetails");

  const toggleDropdown = () => setOpen((prev) => !prev);

  // Закрытие при клике вне
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (wishlistId: number) => {
    onSelect(wishlistId);
    setOpen(false);
  };

  return (
    <div className="custom-select" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="select-button">
        {t("addToList")} ▾
      </button>

      {open && (
        <ul className="select-dropdown">
          {wishlists.map((wishlist) => {
            // ищем первый продукт с imagePath
            const firstWithImage = wishlist.products.find(p => p.imagePath);

            return (
              <li
                key={wishlist.id}
                className="select-option"
                onClick={() => handleSelect(wishlist.id)}
              >
                {firstWithImage ? (
                  <img
                    src={firstWithImage.imagePath!}
                    alt={firstWithImage.name ?? "Product image"}
                    className="wishlist-option-image"
                  />
                ) : (
                  <div className="wishlist-option-placeholder" />
                )}
                <span>{wishlist.name}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
