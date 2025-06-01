import {GetProduct, createFile} from "@/services/products";
import UpdateProduct from "@/components/pages/seller-profile/UpdateProduct";

const EditProductPage = async ({ params }: { params: { id: string, productId: string } }) => {
    const product = await GetProduct(params.productId);
    let files: File[] = [];
    if(product.imagesUrls !== null) {
        for (const url of product.imagesUrls) {
            const file = await createFile(url);
            files.push(file);
        }
    }

    return (
      <UpdateProduct product={product} params={params} files={files}/>
    );
}
export default EditProductPage;