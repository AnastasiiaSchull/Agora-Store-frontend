import { useTranslations } from 'next-intl';
import SellerSettingsPage from '@/components/pages/seller-profile/SellerSettings';
import "@/styles/add-address.css";

function SellerSettings() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <SellerSettingsPage />
        </div>
    );
}
export default SellerSettings;
