import {useTranslations} from 'next-intl';
import Dashboard from '@/components/pages/seller-profile/Dashboard';

function AdministrationBusiness() {
    const t = useTranslations('HomePage');
    return (
      
         <Dashboard/>
      
    );
}
export default AdministrationBusiness;
