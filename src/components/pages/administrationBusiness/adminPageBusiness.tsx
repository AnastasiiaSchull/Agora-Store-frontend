"use client"

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "@/styles/adminBusiness.css";

function AdminPageBusiness() {
  const locale = useTranslations("AdminBusiness");
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [showSubMenu, setShowSubMenu] = useState(false);
  const [stores, setStores] = useState<{ name: string; id: string }[]>([]);

  // fetch для магазинов
  /*useEffect(() => {    
    fetch("/api/stores")
      .then((response) => response.json())
      .then((data) => {
        setStores(data);
      })
      .catch((error) => console.error("Error fetching stores:", error));
  }, []);*/

  // заменить useEffect на fetch для магазинов:
  useEffect(() => {
    setStores([
      { name: "Store1", id: "1" },
      { name: "Store2", id: "2" }
    ]);
  }, []);
  //

  const menuItems = [
    { name: locale("dashboard"), id: "dashboard" },
    {
      name: locale("mystores"),
      id: "mystores",
      subItems: [...stores, { name: locale("addStore"), id: "addstore" }],
    },
    { name: locale("review"), id: "review" },
  ];

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">LOGO</div>
        {menuItems.map((item) => (
          <div key={item.id} className="menu-item-container">
            <button
              onClick={() => {
                if (item.subItems) {
                  setShowSubMenu(!showSubMenu);
                } else {
                  setActiveMenu(item.id);
                }
              }}
              className={`menu-item ${activeMenu === item.id ? "active" : ""}`}
            >
              {item.name}
              {item.subItems && (
                <span className={`arrow ${showSubMenu ? "up" : "down"}`}>▼</span>
              )}
            </button>
            {item.subItems && showSubMenu && (
              <div className="submenu">
                {item.subItems.map((subItem) => (
                  <button
                    key={subItem.id}
                    onClick={() => setActiveMenu(subItem.id)}
                    className={`submenu-item ${
                      activeMenu === subItem.id ? "active" : ""
                    }`}
                  >
                    {subItem.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="content">
      <div className="page-title">
  {menuItems.find((item) => item.id === activeMenu)?.name ||
    stores.find((store) => store.id === activeMenu)?.name }
</div>
        {activeMenu === "review" && (
          <div className="reviews">
            <div className="review-card">Total Reviews: </div>
            <div className="review-card">Average Rating: </div>
            <div className="review-card"></div>
          </div>
        )}
        {activeMenu === "dashboard" && (
          <div>
          {/* Lev, it's for you!!!*/}  
          </div>
        )}
        {activeMenu === "mystores"}
        {stores.some((store) => store.id === activeMenu) && (
          <div></div>
        )}
        {activeMenu === "addstore" && (
          <div></div>
        )}
      </div>
    </div>
  );
}
export default AdminPageBusiness;