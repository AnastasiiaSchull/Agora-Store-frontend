import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import DiscountsClient from "@/components/pages/admin-profile/DiscountsClient";
import { fetchDiscounts } from "@/services/admin-profile";

export default async function Discounts({ locale }: { locale: any }) {
  const discounts = await fetchDiscounts();

  return (
    <div className="main-div">
      <div className="left-section">
        <AdminProfile />
      </div>
      <div className="right-section content-subcategory">
        <h1 className="subcategory-title">{locale("DISCOUNTS")}</h1>
        <DiscountsClient discounts={discounts} />
      </div>
    </div>
  );
}
