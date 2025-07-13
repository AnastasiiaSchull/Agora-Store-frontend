import { AccountCard } from "@/components/ui/AccountCard";
import { Package,LockKeyhole, House ,MapPinHouse, Gift, Headphones, Mail } from "lucide-react";
import "@/styles/account-dashboard.css";
import { useTranslations, useLocale} from "next-intl";

export default function AccountDashboard() {
  const t = useTranslations("AccountDashboard");
  const locale = useLocale();

  return (
    <>
     <h1 className="account-title">{t("title")}</h1>
      <div className="account-grid">
        <AccountCard
          icon={<Package size={95} />}
          title={t("YourOrders.title")}
          description={t("YourOrders.description")}
          href={`/${locale}/account/orders`} 
        />
        <AccountCard
          icon={<LockKeyhole size={95} />}
          title={t("LoginSecurity.title")}
          description={t("LoginSecurity.description")}
          href={`/${locale}/account/security`} 
        />
        <AccountCard
          icon={<MapPinHouse size={95} />}
          title={t("YourAddresses.title")}
          description={t("YourAddresses.description")}
          href={`/${locale}/account/addresses`} 
        />
        <AccountCard
          icon={<Gift size={95} />}
          title={t("GiftCards.title")}
          description={t("GiftCards.description")}
          href={`/${locale}/account/buy-gift-card`}
        />
        <AccountCard
          icon={<Headphones size={95} />}
          title={t("CustomerService.title")}
          description={t("CustomerService.description")}
          href={`/${locale}/account/customer-service`}
        />
        <AccountCard
          icon={<Mail size={95} />}
          title={t("YourLists.title")}
          description={t("YourLists.description")}
          href={`/${locale}/account/shopping-list`}
        />
      </div>
    </>
  );
}
