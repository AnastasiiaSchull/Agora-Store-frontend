import { useTranslations } from 'next-intl';
import RegisterUserPage from '@/components/pages/register-user/RegisterUser';
import "@/styles/reg-user.css";

function RegisterUser() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <RegisterUserPage />
        </div>
    );
}
export default RegisterUser;
