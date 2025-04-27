import { AccountCard } from "@/components/ui/AccountCard";
import { Package,LockKeyhole, House ,MapPinHouse, Gift, Headphones, Mail } from "lucide-react";
import "@/styles/account-dashboard.css";


export default function AccountDashboard() {
  return (
    <>
     <h1 className="account-title">YOUR ACCOUNT</h1>
      <div className="account-grid">
        <AccountCard
          icon={<Package size={95} />}
          title="Your Orders"
          description="Track, return, cancel an order, download invoice or buy again"
          href="/orders"
        />
        <AccountCard
          icon={<LockKeyhole size={95} />}
          title="Login & Security"
          description="Edit login, name, and mobile number"
          href="/security"
        />
        <AccountCard
          icon={<MapPinHouse size={95} />}
          title="Your Addresses"
          description="Edit, remove or set default address"
          href="/addresses"
        />
        <AccountCard
          icon={<Gift size={95} />}
          title="Gift Cards"
          description="View balance or redeem a card, and purchase a new gift card"
          href="/gift-cards"
        />
        <AccountCard
          icon={<Headphones size={95} />}
          title="Customer Service"
          description="Browse self service options, help articles or contact us"
          href="/customer-service"
        />
        <AccountCard
          icon={<Mail size={95} />}
          title="Your Lists"
          description="View, modify, and share your lists, or create new ones"
          href="/lists"
        />
      </div>
    </>
  );
}
