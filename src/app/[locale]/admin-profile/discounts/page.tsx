import Discounts from "@/components/pages/admin-profile/Discounts";
import { getTranslations } from "next-intl/server";
import "@/styles/admin-profile.css";
import "@/styles/profile.css";

export default async function DiscountsPage() {
  const locale = await getTranslations("AdminPanel");

  return (
    <div>
      <Discounts locale={locale} />
    </div>
  );
}

