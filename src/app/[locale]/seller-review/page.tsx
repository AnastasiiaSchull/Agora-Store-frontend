import {useTranslations} from 'next-intl';
import SellerReviewsPage from '@/components/pages/seller-profile/SellerReviewsPage';

function SellerReviews() {
    const t = useTranslations('HomePage');
    return (
        <SellerReviewsPage/>      
    );
}
export default SellerReviews;
