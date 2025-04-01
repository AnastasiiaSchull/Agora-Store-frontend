import { useTranslations } from 'next-intl';
import ResetPasswordPage from '@/components/pages/resetPasswordPage/resetPasswordPage';
import "@/styles/regUser.css";

function ResetPassword() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <ResetPasswordPage />
        </div>
    );
}
export default ResetPassword;
