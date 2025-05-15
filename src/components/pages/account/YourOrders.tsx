import YourOrderItem from './YourOrdersItem';
import { fetchYourOrders } from '@/services/fetch-customer-orders';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import "@/styles/your-orders.css";


export default async function YourOrders() {
  const locale = await getTranslations('YourOrders');
  const cookieStore = await cookies();
  let id: string = cookieStore.get('id')?.value ?? "";

  const orders = await fetchYourOrders(id);

  return (
    <div>
      <hr />
      <div className="page-title">{locale("YOUR ORDERS")}</div >
      <div className="filtration-div ">{orders.length} {locale("orders placed in")} </div >
      <div className="orders-container">
        {orders.length > 0 ? (
          orders.map((order, index) => (
            <YourOrderItem key={index} order={order} />
          ))
        ) : (
          <p>{locale("No orders found")}.</p>
        )}
      </div>
    </div>
  );
}

