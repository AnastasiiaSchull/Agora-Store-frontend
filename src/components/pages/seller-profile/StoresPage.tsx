"use client"
import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import { useTranslations } from "next-intl";
import "@/styles/menuProfile.css";
import "@/styles/profile.css";
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from "next/navigation"; 
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { fetchStores } from '@/services/fetch-stores';


function StoresPage() {
  const router = useRouter();
  const pathname = usePathname();
  const storeId = pathname.split("/").pop(); // Получаем id магазина из URL
  const [store, setStore] = useState<{ name: string; id: number } | null>(null);

  useEffect(() => {
    fetchStores().then((stores : {  name: string; id: number }[]) => {
      const foundStore = stores.find((s) => s.id === Number(storeId));
      console.log(storeId);
      console.log(foundStore);
      console.log(stores);
      setStore(foundStore || null);
    });
  }, [storeId]);

  return (
    <div className="main-div">
      <div className="left-section">
        <SellerProfile />
      </div>
      <div className="right-section">
        {store ? (
          <>
            <h1 className={`${robotoCondensed.className} page-title`}>{store.name}</h1>
          </>
        ) : (
          <h1 className={`${robotoCondensed.className} page-title`}>Store not found</h1>
        )}
      </div>
    </div>
  );
}

export default StoresPage;