"use client";

import "@/styles/shopping-list.css";
import { useState } from "react";
import ShoppingListItem from "@/components/pages/account/ShoppingListItem";
import { useTranslations } from "next-intl";
import { Wishlist } from "@/types/wishlist";

type Props = {
  userId: number;
  wishlists: Wishlist[];
};

export default function ShoppingListClient({ userId, wishlists }: Props) {
  const t = useTranslations("ShoppingList");
  const [activeList, setActiveList] = useState<Wishlist>(wishlists[0]);

  const handleSelectList = (id: number) => {
    const selected = wishlists.find((w) => w.id === id);
    if (selected) setActiveList(selected);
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
          </ul>
        </div>

        <div className="right-column">
          <ShoppingListItem
            products={activeList.products}
            wishlist={activeList}
          />
        </div>
      </div>
    </div>
  );
}


