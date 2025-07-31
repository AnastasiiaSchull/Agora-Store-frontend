import { useTranslations } from 'next-intl';
import RegisterTransitionPage from '@/components/pages/register-transition/RegisterTransition';
import "@/styles/reg-user.css";

function RegisterTransition() {
    const t = useTranslations('HomePage');
    return (
        <div>
            <RegisterTransitionPage />
        </div>
    );
}

export default RegisterTransition;
