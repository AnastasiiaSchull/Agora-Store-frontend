'use client';

import {useEffect, useState} from 'react';
import { useTranslations } from 'next-intl';
import YourOrderItem from './YourOrdersItem';

import { useSearchParams, useRouter } from "next/navigation";

const YourOrdersTabs = ({ orders, id }: { orders: any[]; id: string }) => {
  const t = useTranslations('YourOrders');
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab') as 'orders' | 'returns' ?? 'orders';

  const handleTabChange = (tab: 'orders' | 'returns') => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set('tab', tab);
    newParams.set('page', '1'); // сбрасываем пагинацию
    router.push(`?${newParams.toString()}`);
  };

    useEffect(() => {
        sessionStorage.removeItem("selectedAddress");
        sessionStorage.removeItem("GiftCardId");
        sessionStorage.removeItem("checkoutProducts");
        sessionStorage.removeItem("total");
    }, []);
  return (
    <div>
      <div className="tab-switcher">
        <button
          className={`tab-button ${currentTab === 'orders' ? 'active' : ''}`}
          onClick={() => handleTabChange('orders')}
        >
          {t('Orders')}
        </button>
        <button
          className={`tab-button ${currentTab === 'returns' ? 'active' : ''}`}
          onClick={() => handleTabChange('returns')}
        >
          {t('Returns')}
        </button>
      </div>

      <div className="orders-container">
        {orders.length > 0 ? (
          orders.map((order, index) => (
            <YourOrderItem key={index} order={order} id={id} />
          ))
        ) : (
          <p>{t('No orders found')}.</p>
        )}
      </div>
    </div>
  );
};
export default YourOrdersTabs;