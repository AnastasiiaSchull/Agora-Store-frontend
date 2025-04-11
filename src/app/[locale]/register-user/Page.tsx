import { useTranslations } from 'next-intl';
import RegisterUserPage from '@/components/pages/register-user/RegisterUser';
import "@/styles/regUser.css";

function RegisterUser() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <RegisterUserPage />
        </div>
    );
}
export default RegisterUser;
