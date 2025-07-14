import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import YourOrders from "@/components/pages/account/YourOrders";
import "@/styles/your-orders.css";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

// type Props = {
//     searchParams: {
//         months?: string;
//         page?: string;
//         pageSize?: string;
//     };
// };

// type PageProps = Promise<{
//
//     months?: string;
//     page?: string;
//     pageSize?: string;
// }>;
//
// export default async function YourOrdersPage(props : { searchParams: PageProps }) {
type PageSearchParamsType = {
    months?: string;
    page?: string;
    pageSize?: string;
};

export default async function YourOrdersPage(props: { searchParams: Promise<PageSearchParamsType> }) {

    const searchParams = await props.searchParams;
    return (
        <PageWrapper>
            <ResponsiveLayout>
                <YourOrders searchParams={searchParams} />
            </ResponsiveLayout>
            <Footer />
        </PageWrapper>
    );
}
