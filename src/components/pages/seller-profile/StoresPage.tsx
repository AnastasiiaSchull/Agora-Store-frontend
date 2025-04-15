import { Roboto_Condensed } from 'next/font/google';
const robotoCondensed = Roboto_Condensed({ subsets: ['latin'], weight: ['400', '600'] });

import "@/styles/menu-profile.css";
import "@/styles/profile.css";
import SellerProfile from '@/components/pages/seller-profile/SellerProfile';
import { fetchStores } from '@/services/fetch-stores';
import { cookies } from 'next/headers';
import decryptData from "@/services/session"

type Props = {
  storeId: number;
};

export default async function StoresPage({ storeId }: Props) {
  /*get session section*/
  const cookieStore = await cookies();
  //let id:string = cookieStore.get('id')?.value ?? "";
  const id = cookieStore.get("id")?.value;

  if (!id) {
    throw new Error("Cookie 'id' is missing");
  }
  
  let sellerId: string | null;
  
  try {
    sellerId = await decryptData(id);
  } catch (error) {
    console.error("Error while decrypting sellerId:", error);
    throw new Error("SellerId can't be decrypting");
  }
  
  if (!sellerId) {
    return null;
  }
  

  const stores = await fetchStores(sellerId);
  const store = stores.find((s) => s.id === storeId);

  return (
    <div className="main-div">
      <div className="left-section">
        <SellerProfile sellerId={sellerId} />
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
