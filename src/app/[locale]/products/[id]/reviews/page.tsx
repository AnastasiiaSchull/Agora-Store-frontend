import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ProductReviewsPage from "@/components/pages/products/ProductReviews";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

interface Props {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{
        page?: string;
        pageSize?: string;
    }>;
}

export default async function ProductReviews(props: Props) {
    const params = await props.params;
    const searchParams = await props.searchParams;

    if (!params) {
        throw new Error("Invalid productId");
    }

    return (
        <PageWrapper>
            <ResponsiveLayout>
                <ProductReviewsPage params={params} searchParams={searchParams} />
            </ResponsiveLayout>
            <Footer />
        </PageWrapper>
    );
}

