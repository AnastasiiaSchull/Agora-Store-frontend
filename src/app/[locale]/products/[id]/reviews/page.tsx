import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ProductReviewsPage from "@/components/pages/products/ProductReviews";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function ProductReviews(props: Props) {
    const { id } = await props.params;

    if (!id) {
        throw new Error("Invalid productId");
    }

    return (
        <PageWrapper>
            <Navbar />
            <ProductReviewsPage id={id} />
            <Footer />
        </PageWrapper>
    );
}


