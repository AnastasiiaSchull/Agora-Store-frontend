import {GetProduct, GetProductForSeller} from "@/services/products";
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

    return (
      <UpdateProduct product={product} params={params} />
    );
}
export default EditProductPage;