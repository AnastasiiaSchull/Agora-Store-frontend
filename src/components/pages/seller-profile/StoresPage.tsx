import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { fetchStores } from '@/services/fetch-stores';

type Props = {
  storeId: number;
};

export default async function StoresPage({ storeId }: Props) {
  const stores = await fetchStores();
  const store = stores.find((s) => s.id === storeId);

  return (
    <div className="main-div">
      <div className="left-section">
        <SellerProfile />
      </div>
      <div className="right-section">
        {store ? (
          <h1 className={`${robotoCondensed.className} page-title`}>{store.name}</h1>
        ) : (
          <h1 className={`${robotoCondensed.className} page-title`}>Store not found</h1>
        )}
      </div>
    </div>
  );
}
