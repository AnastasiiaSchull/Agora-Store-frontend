"use client";

import "@/styles/shopping-list.css";
import "@/styles/globals.css";
import { useState } from "react";
import ShoppingListItem from "@/components/pages/account/ShoppingListItem";
import { useTranslations } from "next-intl";
import { Wishlist } from "@/types/wishlist";
import { createWishlist } from "@/services/wishlist-service";
import Spinner from "@/components/ui/Spinner";
import api from "@/utils/axios";

type Props = {
  userId: number;
  wishlists: Wishlist[];
};

export default function ShoppingListClient({ userId, wishlists }: Props) {
  const t = useTranslations("ShoppingList");

  const [wishlistState, setWishlistState] = useState<Wishlist[]>(wishlists);
  const [activeList, setActiveList] = useState<Wishlist | null>(
    wishlists[0] ?? null
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setNewListName("");
  };

  const handleSelectList = (id: number) => {
    const selected = wishlistState.find((w) => w.id === id);
    setActiveList(selected ?? null);
  };

  const handleCreateList = async () => {
    if (!newListName.trim()) return;

    try {
      setIsLoading(true);

      const newWishlist = await api
        .post("/api/Wishlist/create", {
          name: newListName,
          customer: { id: userId },
        })
        .then((res) => res.data);

      setWishlistState((prev) => [...prev, newWishlist]);
      setActiveList(newWishlist);
      closeModal();
    } catch (error) {
      console.error(error);
      alert("Error creating wishlist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="main-div-shl">
      <h1 className="page-title">{t("shoppingList")}</h1>
      <div className="lists-title">{t("yourLists")}</div>
      <div className="shopping-list-layout">
        <div className="left-column">
          <ul className="wishlist-menu">
            {wishlistState.map((list) => (
              <li
                key={list.id}
                className={`wishlist-item ${
                  activeList?.id === list.id ? "active" : ""
                }`}
                onClick={() => handleSelectList(list.id)}
              >
                {list.name}
              </li>
            ))}
            <li
              className="wishlist-item create-list-button"
              onClick={openModal}
            >
              + {t("createShoppingList")}
            </li>
          </ul>
        </div>

        <div className="right-column">
          {activeList ? (
            <ShoppingListItem
              products={activeList.products}
              wishlist={activeList}
            />
          ) : (
            <div className="empty-list-message">{t("noLists")}</div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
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
            <p className="info-text">{t("modalInfoText")}</p>
            <div className="modal-footer">
              <div className="footer-text">
                <p>{t("celebrationQuestion")}</p>
                <p>
                  <a href="#">{t("createGiftList")}</a>
                </p>
              </div>
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={closeModal}>
                  {t("cancel")}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={handleCreateList}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Spinner size="small" color="#fff" />
                  ) : (
                    t("create")
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
