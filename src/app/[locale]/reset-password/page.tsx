import { useTranslations } from 'next-intl';
import ResetPasswordPage from '@/components/pages/reset-password-page/ResetPasswordPage';
import "@/styles/reg-user.css";

function ResetPassword() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <ResetPasswordPage />
        </div>
    );
}
export default ResetPassword;
