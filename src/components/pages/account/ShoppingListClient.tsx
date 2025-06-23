"use client";

import "@/styles/shopping-list.css";
import { useState } from "react";
import ShoppingListItem from "@/components/pages/account/ShoppingListItem";
import { useTranslations } from "next-intl";
import { Wishlist } from "@/types/wishlist";
import { createWishlist } from "@/services/wishlist-service";
import Spinner from "@/components/ui/Spinner";

type Props = {
  userId: number;
  wishlists: Wishlist[];
};

export default function ShoppingListClient({ userId, wishlists }: Props) {
  const t = useTranslations("ShoppingList");
  const [activeList, setActiveList] = useState<Wishlist>(wishlists[0]);

  // modal window for create new list:
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const [newListName, setNewListName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectList = (id: number) => {
    const selected = wishlists.find((w) => w.id === id);
    if (selected) setActiveList(selected);
  };

  const handleCreateList = async () => {
    if (!newListName.trim()) return;

    try {
      setIsLoading(true);
      await createWishlist({
        name: newListName,
        customer: { id: userId },
      });
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Error creating wishlist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="main-div">
      <div className="page-title padding-title">{t("shoppingList")}</div>
      <div className="lists-title">{t("yourLists")}</div>
      <div className="shopping-list-layout">
        <div className="left-column">
          <ul className="wishlist-menu">
            {wishlists.map((list) => (
              <li
                key={list.id}
                className={`wishlist-item ${activeList?.id === list.id ? "active" : ""}`}
                onClick={() => handleSelectList(list.id)}
              >
                {list.name}
              </li>
            ))}
            <li className="wishlist-item create-list-button" onClick={openModal}>
              + {t("createShoppingList")}
            </li>
          </ul>
        </div>

        <div className="right-column">
          <ShoppingListItem
            products={activeList.products}
            wishlist={activeList}
          />
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="title">{t("createNewList")}</div>
            <label className="list-name">
              {t("listName")}
              <input
                type="text"
                placeholder="Shopping list"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                required
              />
            </label>
            <p className="info-text">
              {t("modalInfoText")}
            </p>
            <div className="modal-footer">
              <div className="footer-text">
                <p>{t("celebrationQuestion")}</p>
                <p><a href="#">{t("createGiftList")}</a></p>
              </div>
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={closeModal}>{t("cancel")}</button>
                <button className="btn btn-secondary" onClick={handleCreateList} disabled={isLoading}>
                  {isLoading ? <Spinner size="small" color="#fff" /> : t("create")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


