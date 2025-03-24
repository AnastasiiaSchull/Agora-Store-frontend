import {useTranslations} from 'next-intl';
import AdminPageBusiness from '@/components/pages/administrationBusiness/adminPageBusiness';

function AdministrationBusiness() {
    const t = useTranslations('HomePage');
    return (
      <div>
         <AdminPageBusiness/>
      </div>
    );
}
export default AdministrationBusiness;
