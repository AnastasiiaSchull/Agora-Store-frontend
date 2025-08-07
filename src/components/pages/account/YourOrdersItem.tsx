'use client';

import "@/styles/your-orders.css";
import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";

const getStatusColor = (status: string) =>
  status === "Delivered" || status === "Completed" ? "#000000" : "#FFB000";

const getDisplayStatus = (status: string, translate: (key: string) => string) =>
  status === "Delivered" || status === "Completed"
    ? translate("Delivered")
    : status === "Shipped"
      ? translate("Shipped")
      : translate(status);

export default function YourOrderItem({ order, id }: { order: any, id: string }) {
  const locale = useTranslations("YourOrders");
  const l = useTranslations("AdminBusiness");
  const localeURL = useLocale();
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const currentLocale = pathname.split("/")[1];
  // Закрытие при клике вне или через 3 секунды
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    function handleClickOutside(event: MouseEvent) {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node)
      ) {
        setShowTooltip(false);
      }
    }

    if (showTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
      timeoutId = setTimeout(() => {
        setShowTooltip(false);
      }, 3000);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(timeoutId);
    };
  }, [showTooltip]);

  const getPrimaryAction = () => {
    switch (order.status) {
      case "Shipped":
      case "Pending":
      case "Processing":
        return {
          label: locale("trackPackage"),
          action: () => router.push(`/${localeURL}/account/orders/track/${order.id}`)
        };
      case "Delivered":
      case "Completed":
        return {
          label: locale("getProductSupport"),
          action: () => {
            /* переход на страницу поддержки */
          }
        };
      case "Cancelled":
      case "Refunded":
      case "PartialRefunded":
      case "RefundRequested":
        return {
          label: locale("buyItAgain"),
          action: () => router.push(`/${currentLocale}/products/${order.productId}`)
        };
      default:
        return {
          label: "Action",
          action: () => { }
        };
    }
  };
  const primaryAction = getPrimaryAction();

  return (
    <div className="order-card">
      <div className="order-header">
        <div className="order-info-left">
          <div className="order-info-item">
            <p className="label">{locale("orderPlaced")}</p>
            <p className="value">{order.date}</p>
          </div>
          <div className="order-info-item">
            <p className="label">{locale("total")}</p>
            <p className="value">${order.priceAtMoment}</p>
          </div>
          <div className="order-info-item">
            <p className="label">{locale("dispatchTo")}</p>
            <p className="value name-tooltip" onClick={() => setShowTooltip(!showTooltip)}>
              {order.userName} {order.userSurname}
              <ChevronDown size={14} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
              {showTooltip && (
                <span className="tooltip-wrapper" ref={tooltipRef}>
                  <span className="tooltip">
                    <strong>{order.userName} {order.userSurname}</strong><br />
                    {order.userAddress.building}, {order.userAddress.street}, {order.userAddress.appartement}<br />
                    {order.userAddress.postalCode}, {order.userAddress.city}, {order.userAddress.countryName}
                  </span>
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="order-info-right">
          <p><strong>{locale("order")} #: {order.orderNumber}</strong></p>
          <div className="order-links">
            <a href="#">{locale("viewOrderDetails")}</a>
            <a href="#">{locale("invoice")} <ChevronDown size={14} style={{ verticalAlign: 'middle', marginLeft: 4 }} /></a>
          </div>
        </div>
      </div>
      <hr />

      <div className="order-body">
        <div className="order-product-layout">
          <div className="order-product-section">
            <div className="order-status" style={{ color: getStatusColor(order.status), marginBottom: 8 }}>
              {getDisplayStatus(order.status, l)}
            </div>
            <div className="your-orders-product-info">
              <div className="product-image-wrapper">
                <img src={order.productImage} alt={order.productName} className="your-orders-product-image" />
              </div>
              <div className="product-meta">
                <a href={`/${currentLocale}/products/${order.productId}`} className="product-title">
                  {order.productName} — {order.productDescription}
                </a>
              </div>
            </div>
            <div className="buy-it-again">
              <button
                className="secondary-action"
                onClick={() => router.push(`/${currentLocale}/products/${order.productId}`)}
              >
                {locale("buyItAgain")}
              </button>
            </div>
          </div>
          <div className="order-actions-buttons">
            <button
              className="primary-action"
              onClick={primaryAction.action}
            >
              {primaryAction.label}
            </button>
            {(() => {
              const [day, month, year] = order.date.split("/");
              const orderDate = new Date(`${year}-${month}-${day}`);
              console.log("orderDate ->" + orderDate);
              const today = new Date();
              console.log("today ->" + today);
              const diffInDays = Math.floor((today.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
              const canReturn = (diffInDays <= 30) && (order.status === "Delivered" || order.status === "Completed");
              console.log("diffInDays ->" + diffInDays);
              console.log("order id ->", order.id);
              return (
                <button
                  className="secondary-action"
                  disabled={!canReturn}
                  style={!canReturn ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                  onClick={() => {
                    if (canReturn) {
                      router.push(`/${localeURL}/account/orders/return-product/${order.id}`, {
                        scroll: true,
                      });
                    }
                  }}
                >
                  {locale("returnProduct")}
                </button>
              );
            })()}

            <button
              className="secondary-action"
              onClick={() =>
                router.push(
                  `/${localeURL}/account/review-product?userId=${id}&productId=${order.productId}&productImage=${encodeURIComponent(order.productImage)}&productName=${encodeURIComponent(order.productName)}&productDescription=${encodeURIComponent(order.productDescription)}`
                )
              }
            >
              {locale("writeProductReview")}
            </button>
            <button className="secondary-action" onClick={() =>
              router.push(
                `/${localeURL}/account/review-seller?userId=${id}&storeName=${encodeURIComponent(order.storeName)}&sellerId=${encodeURIComponent(order.sellerId)}`
              )

            }
            >{locale("leaveSellerFeedback")}</button>
          </div>
        </div>
      </div>
    </div >
  );
}
