import YourOrderItem from './YourOrdersItem';
import { fetchYourOrders } from '@/services/fetch-customer-orders';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import "@/styles/your-orders.css";


export default async function YourOrders() {
  //const locale = await getTranslations('');
  const cookieStore = await cookies();
  let id: string = cookieStore.get('id')?.value ?? "";

  const orders = await fetchYourOrders(id);

  return (
    <div>
      <hr />
      <div className="page-title">YOUR ORDERS</div >
      <div className="filtration-div ">{orders.length} orders plased in </div >
      <div className="orders-container">
        {orders.length > 0 ? (
          orders.map((order, index) => (
            <YourOrderItem key={index} order={order} />
          ))
        ) : (
          <p>No orders found.</p>
        )}
      </div>
    </div>
  );
}

