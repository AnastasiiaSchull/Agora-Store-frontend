import {GetProduct, createFile, GetProductForSeller} from "@/services/products";
import UpdateProduct from "@/components/pages/seller-profile/UpdateProduct";
type Props = {
    id: string,
    productId: string
}

const EditProductPage = async (props : { params: Promise<Props> }) => {
    const params = await props.params;
    const product = await GetProductForSeller(params.productId);
    let files: File[] = [];
     if(product.imagesUrls !== undefined) {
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