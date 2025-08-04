import {useTranslations} from 'next-intl';
import RegisterBusinessPage from '@/components/pages/register-business/RegisterBusinessPage';
import "@/styles/reg-business.css"

function RegisterBusiness() {
    const t = useTranslations('HomePage');
    return (
      <div>
         <RegisterBusinessPage/>
      </div>
    );
}
export default RegisterBusiness;
