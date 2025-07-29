import PageWrapper from "@/components/ui/PageWrapper";
import StoreGrid from "@/components/pages/store/StoreGrid";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default async function StorePage(props: any) {
    const params = await props.params;

    return (
        <main>
            <PageWrapper>
                <ResponsiveLayout>
                    <StoreGrid id={params.id}/>
                </ResponsiveLayout>
            </PageWrapper>

        </main>
    );
}
