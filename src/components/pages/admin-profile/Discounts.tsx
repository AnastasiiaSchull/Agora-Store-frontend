import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import DiscountsClient from "@/components/pages/admin-profile/DiscountsClient";
import { fetchDiscounts } from "@/services/admin-profile";
import "@/styles/admin-profile-discount.css";

export default async function Discounts({ locale }: { locale: any }) {
  const discounts = await fetchDiscounts();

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
