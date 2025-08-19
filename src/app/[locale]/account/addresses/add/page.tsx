import { useTranslations } from 'next-intl';
import AddAddressPage from '@/components/pages/account/AddAddress';
import "@/styles/add-address.css";

function AddAddress() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <AddAddressPage />
        </div>
    );
}
export default AddAddress;
