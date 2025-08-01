import OrdersClient from "@/components/pages/seller-profile/OrdersClient";
import { GetFiltredOrders, GetOrders } from "@/services/order";
import "@/styles/profile.css";
import { OrderItem } from "@/types/seller-profile";
import api from "@/utils/axios";

export default async function Orders({
  searchParams,
  params,
}: {
  params: { id: string };
  searchParams?: {
    page?: string;
    pageSize?: string;
    filterField?: string;
    filterValue?: string;
  };
}) {
  const page = parseInt(searchParams?.page || "1");
  const pageSize = parseInt(searchParams?.pageSize || "10");
  const filterField = searchParams?.filterField || "";
  const filterValue = (searchParams?.filterValue || "").toLowerCase();
  let data: OrderItem[] = [];
  if (filterValue == "") {
    const res = await api.get(
      `/api/order/get-orders-by-store/${parseInt(params.id)}`
    );
    data = res.data;
  }

  if (filterValue != "") {
    const res = await api.get(`/api/order/get-filtered-orders-by-store`, {
      params: {
        id: parseInt(params.id),
        filterField,
        filterValue,
      },
    });
    data = res.data;
  }
  const paginatedOrders = data.slice((page - 1) * pageSize, page * pageSize);

  return (
    <OrdersClient
      id={parseInt(params.id)}
      page={page}
      pageSize={pageSize}
      orders={paginatedOrders}
      totalCount={data.length}
    />
  );
}
