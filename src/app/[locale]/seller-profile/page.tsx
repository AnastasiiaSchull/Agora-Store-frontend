import {useTranslations} from 'next-intl';
import Dashboard from '@/components/pages/sellerProfile/dashboard';

function AdministrationBusiness() {
    const t = useTranslations('HomePage');
    return (
      
         <Dashboard/>
      
    );
}
export default AdministrationBusiness;
