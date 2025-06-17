import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type Wishlist = {
  id: number;
  name: string;
  products: { imagePath: string; name: string }[];
};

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
          {wishlists.map((wishlist) => (
            <li
              key={wishlist.id}
              className="select-option"
              onClick={() => handleSelect(wishlist.id)}
            >
              <img
                src={wishlist.products[0]?.imagePath || "/default-product.png"}
                alt={wishlist.products[0]?.name || "Product image"}
                className="wishlist-option-image"
              />
              <span>{wishlist.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
