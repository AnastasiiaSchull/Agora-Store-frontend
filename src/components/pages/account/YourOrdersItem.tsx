'use client';

import "@/styles/your-orders.css";
import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const getStatusColor = (status: string) =>
  status === "Delivered" || status === "Completed" ? "#000000" : "#FFB000";

const getDisplayStatus = (status: string) =>
  status === "Delivered" || status === "Completed"
    ? "Delivered"
    : status === "Shipped"
      ? "Arriving"
      : status;

export default function YourOrderItem({ order }: { order: any }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef<HTMLSpanElement>(null);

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

  return (
    <div className="order-card">
      <div className="order-header">
        <div className="order-info-left">
          <div className="order-info-item">
            <p className="label">ORDER PLACED</p>
            <p className="value">{order.date}</p>
          </div>
          <div className="order-info-item">
            <p className="label">TOTAL</p>
            <p className="value">{order.priceAtMoment}</p>
          </div>
          <div className="order-info-item">
            <p className="label">DISPATCH TO</p>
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
          <p><strong>ORDER #: {order.orderNumber}</strong></p>
          <div className="order-links">
            <a href="#">View order details</a>
            <a href="#">Invoice <ChevronDown size={14} style={{ verticalAlign: 'middle', marginLeft: 4 }} /></a>
          </div>
        </div>
      </div>
      <hr />

      <div className="order-body">
        <div className="order-product-layout">
          <div className="order-product-section">
            <div className="order-status" style={{ color: getStatusColor(order.status), marginBottom: 8 }}>
              {getDisplayStatus(order.status)}
            </div>
            <div className="product-info">
              <div className="product-image-wrapper">
                <img src={order.productImage} alt={order.productName} className="product-image" />
              </div>
              <div className="product-meta">
                <div className="product-text">
                  <a href="#" className="product-title">
                    {order.productName} — {order.productDescription}
                  </a>
                </div>
              </div>
            </div>
            <div className="buy-it-again">
              <button className="secondary-action">Buy It Again</button>
            </div>
          </div>
          <div className="order-actions-buttons">
            <button className="primary-action">
              {
                order.status === "Shipped" ? "Track package" :
                  (order.status === "Delivered" || order.status === "Completed") ? "Get product support" :
                    (order.status === "Cancelled" || order.status === "Refunded") ? "Buy it again" :
                      (order.status === "Pending" || order.status === "Processing") ? "View or edit order" :
                        "Action"
              }
            </button>
            <button className="secondary-action">Ask Product Question</button>
            <button className="secondary-action">Write a Product Review</button>
            <button className="secondary-action">Leave Seller Feedback</button>
          </div>
        </div>
      </div>
    </div >
  );
}
