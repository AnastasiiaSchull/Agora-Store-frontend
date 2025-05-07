import {useTranslations} from 'next-intl';
import Dashboard from '@/components/pages/seller-profile/Dashboard';
import LayoutWrapper from '@/components/ui/LayoutWrapper';
function AdministrationBusiness() {
    return (
        <LayoutWrapper>
         <Dashboard/>
        </LayoutWrapper>
    );
}
export default AdministrationBusiness;
