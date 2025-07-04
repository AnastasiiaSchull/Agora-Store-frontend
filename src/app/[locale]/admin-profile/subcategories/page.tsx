import Subcategories from '@/components/pages/admin-profile/Subcategories';
import "@/styles/admin-profile.css";
import "@/styles/admin-profile-subcategory.css";
import "@/styles/profile.css";

type PageSearchParamsType = {  
  page?: string;
  pageSize?: string;
};

export default async function SubcategoriesPage(props: { searchParams: Promise<PageSearchParamsType> }) {
  const searchParams = await props.searchParams;

  return (
    <div>
      <Subcategories searchParams={searchParams} />
    </div>
  );
}

