"use client";

import "@/styles/shopping-list.css";
import { useState } from "react";
import ShoppingListItem from "@/components/pages/account/ShoppingListItem";
import { useTranslations } from "next-intl";

type Props = {
  userId: number;
  wishlists: Wishlist[];
};

export default function ShoppingListClient({ userId, wishlists }: Props) {
  const t = useTranslations("ShoppingList");
  const [activeList, setActiveList] = useState<Wishlist | null>(null);

  const handleSelectList = (id: number) => {
    const selected = wishlists.find((w) => w.id === id) || null;
    setActiveList(selected);
  };

  return (
    <div className="main-div">
      <div className="page-title padding-title">{t("shoppingList")}</div>
      <div className="shopping-list-layout">
        <div className="left-column">
          <div className="lists-title">{t("yourLists")}</div>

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
          </ul>
        </div>

        <div className="right-column">
          {activeList ? (
            <ShoppingListItem
              products={activeList.products}
              wishlist={activeList}
            />
          ) : (
            <div>{t("selectList")}</div>
          )}
        </div>
      </div>
    </div>
  );
}

