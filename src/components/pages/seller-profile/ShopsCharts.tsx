"use client";
import { useTranslations } from "next-intl";

interface SaleByCategoryProps {
  data: { storeName: string; totalOrders: number; totalRevenue: number }[];
 
}
const ShopTable: React.FC<SaleByCategoryProps> = ({ data }) => {
  const locale = useTranslations("AdminBusiness");

  return (
    <div className="table-container">
      <h2 className="table-title">{locale("Shops")}</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>{locale("Name")}</th>
            <th>{locale("Orders")}</th>
            <th>{locale("Total revenue")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((shop, index) => (
            <tr key={index}>
              <td>{shop.storeName}</td>
              <td>{shop.totalOrders}</td>
              <td>{shop.totalRevenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShopTable;
