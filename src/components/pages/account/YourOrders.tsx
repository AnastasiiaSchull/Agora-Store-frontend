import YourOrderItem from './YourOrdersItem';
import OrderFilter from '@/components/ui/OrderFilter';
import { fetchYourOrders } from '@/services/fetch-customer-orders';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import "@/styles/your-orders.css";


type Props = {
  searchParams: { months?: string };
};

export default async function YourOrders({ searchParams }: Props) {
  const locale = await getTranslations('YourOrders');
  const cookieStore = await cookies();
  const id = cookieStore.get('id')?.value ?? "";

  // Парсим значение months из query, если есть
  const months = searchParams.months ? parseInt(searchParams.months) : undefined;

  const orders = await fetchYourOrders(id, months);

  return (
    <div>
      <hr />
      <div className="page-title">{locale("YOUR ORDERS")}</div>
      <div className="filtration-div">
        <span>{orders.length} {locale("orders placed in")}</span>
        <OrderFilter currentValue={searchParams.months} />
      </div>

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


