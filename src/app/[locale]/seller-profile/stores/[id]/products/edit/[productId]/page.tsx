import {GetProduct, createFile, GetProductForSeller} from "@/services/products";
import UpdateProduct from "@/components/pages/seller-profile/UpdateProduct";
import {ProductForSeller} from "@/types/seller-profile";
import api from "@/utils/axios";
type Props = {
    id: string,
    productId: string
}

const EditProductPage = async (props : { params: Promise<Props> }) => {
    const params = await props.params;
    let product: ProductForSeller;
    const response = await api.get(`/api/products/details/${params.productId}`);
    product =  response.data;
    // let files: File[] = [];
    //  if(product.imagesUrls !== undefined) {
    //      if (Array.isArray(product.imagesUrls)) {
    //          for (const url of product.imagesUrls) {
    //              const imagePath = url.split('/images/')[1];
    //              const response = await api.get(`/api/products/image/${encodeURIComponent(imagePath)}`, {
    //                  responseType: 'blob'
    //              });
    //              const file = new File([response.data], `image.jpg`, { type: 'image/jpeg' });
    //              files.push(file);
    //          }
    //      }
    //
    //  }

    return (
      <UpdateProduct product={product} params={params} />
    );
}
export default EditProductPage;