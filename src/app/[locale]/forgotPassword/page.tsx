import { useTranslations } from 'next-intl';
import ForgotPasswordPage from '@/components/pages/forgotPasswordPage/forgotPasswordPage';
import "@/styles/regUser.css";

function ForgotPassword() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <ForgotPasswordPage />
        </div>
    );
}
export default ForgotPassword;
