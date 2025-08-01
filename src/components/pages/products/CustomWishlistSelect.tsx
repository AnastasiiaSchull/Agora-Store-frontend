import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { Wishlist } from "@/types/wishlist";
import Spinner from "@/components/ui/Spinner";
import { createWishlist } from "@/services/wishlist-service";
import "@/styles/shopping-list.css";
import api from "@/utils/axios";

export default function CustomWishlistSelect({
  wishlists,
  onSelect,
  customerId,
}: {
  wishlists: Wishlist[];
  onSelect: (wishlistId: number) => void;
  customerId: number | null;
}) {
  const [open, setOpen] = useState(false);
  const [localWishlists, setLocalWishlists] = useState<Wishlist[]>(wishlists);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("ProductDetails");
  const w = useTranslations("ShoppingList");

  const toggleDropdown = () => setOpen((prev) => !prev);
  const closeModal = () => {
    setIsModalOpen(false);
    setNewListName("");
  };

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

  const handleCreateList = async () => {
    if (!newListName.trim() || !customerId) return;

    setIsLoading(true);

    try {
      const body = {
        name: newListName.trim(),
        customer: { id: customerId },
      };

      const response = await api.post("/api/Wishlist/create", body);
      const newWishlist = response.data;

      setLocalWishlists((prev) => [...prev, newWishlist]);
      closeModal();
    } catch (error) {
      console.error("Error creating list:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="custom-select" ref={dropdownRef}>
        <button onClick={toggleDropdown} className="select-button">
          {t("addToList")} ▾
        </button>

        {open && (
          <ul className="select-dropdown">
            {localWishlists.map((wishlist) => {
              const firstWithImage = wishlist.products.find((p) => p.imagePath);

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
            <li
              className="select-option create-new create-list-button"
              onClick={() => {
                setOpen(false);
                setIsModalOpen(true);
              }}
            >
              + {w("createShoppingList")}
            </li>
          </ul>
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            <div className="title">{w("createNewList")}</div>
            <label className="list-name">
              {w("listName")}
              <input
                type="text"
                placeholder="Shopping list"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                required
              />
            </label>
            <p className="info-text">{w("modalInfoText")}</p>
            <div className="modal-footer">
              <div className="footer-text">
                <p>{w("celebrationQuestion")}</p>
                <p>
                  <a href="#">{w("createGiftList")}</a>
                </p>
              </div>
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={closeModal}>
                  {w("cancel")}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={handleCreateList}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Spinner size="small" color="#fff" />
                  ) : (
                    w("create")
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
