'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import YourOrderItem from './YourOrdersItem';

export default function OrdersTabs({ orders, id }: { orders: any[]; id: string }) {
  const [activeTab, setActiveTab] = useState<'orders' | 'returns'>('orders');
  const t = useTranslations('YourOrders'); 

  const filtered = orders.filter(order =>
    activeTab === 'orders'
      ? !['Refunded', 'PartialRefunded', 'RefundRequested'].includes(order.status)
      : ['Refunded', 'PartialRefunded', 'RefundRequested'].includes(order.status)
  );

  return (
    <div>
      <div className="tab-switcher">
        <button
          className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          {t('Orders')}
        </button>
        <button
          className={`tab-button ${activeTab === 'returns' ? 'active' : ''}`}
          onClick={() => setActiveTab('returns')}
        >
          {t('Returns')}
        </button>
      </div>

      <div className="orders-container">
        {filtered.length > 0 ? (
          filtered.map((order, index) => (
            <YourOrderItem key={index} order={order} id={id} />
          ))
        ) : (
          <p>{t('No orders found')}.</p>
        )}
      </div>
    </div>
  );
}
