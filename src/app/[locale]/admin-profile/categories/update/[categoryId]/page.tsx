import {useTranslations} from 'next-intl';
import EditCategory from '@/components/pages/admin-profile/EditCategory';

type Props = {
    locale: string;
    categoryId: string;
};

async function EditCategoryPage(props: {params: Promise<Props> }) {
    const t = useTranslations('HomePage');
    const params = await props.params;
    return (
        <div>
            <EditCategory categoryId={params.categoryId}/>
        </div>
    );
}

export default EditCategoryPage;
