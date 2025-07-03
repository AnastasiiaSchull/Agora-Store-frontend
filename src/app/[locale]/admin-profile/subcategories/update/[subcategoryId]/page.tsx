import UpdateSubcategory from "@/components/pages/admin-profile/UpdateSubcategory";

type Props = {
    subcategoryId: string;
}
async function UpdateSubcategoryPage(props: {params: Promise<Props>}){
    const params = await props.params;
    return (
        <UpdateSubcategory subcategoryId={params.subcategoryId}/>
    );
}
export default UpdateSubcategoryPage;