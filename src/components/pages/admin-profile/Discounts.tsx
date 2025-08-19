import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import DiscountsClient from "@/components/pages/admin-profile/DiscountsClient";
import { fetchDiscounts } from "@/services/admin-profile";
import "@/styles/admin-profile-discount.css";
import api from "@/utils/axios";

export default async function Discounts({ locale }: { locale: any }) {
  let discounts = [];
  try {
    const res = await api.get("/api/discount");
    discounts = res.data;
  } catch (error) {
    console.error("Ошибка при получении скидок:", error);
  }

  return (
    <div className=" discount-main-div">
      <div className=" discount-left-section">
        <AdminProfile />
      </div>
      <div className=" discount-right-section ">
        <h1 className=" discount-h1">{locale("DISCOUNTS")}</h1>
        <DiscountsClient discounts={discounts} />
      </div>
    </div>
  );
}
