/*import AddProductPage from "@/components/pages/seller-profile/AddProductPage";

interface Props {
  params: { id: string };
}

export default async function AddProduct({ params }: Props) {
  const { id } = params;

  const storeId = Number(id);

  if (!storeId || isNaN(storeId)) {
    throw new Error("Invalid storeId");
  }

  return <AddProductPage storeId={storeId} />;
}*/
import AddProductPage from "@/components/pages/seller-profile/AddProductPage";

interface Props {
  params: Promise<{ id: string }>; // ключ: params — это Promise
}

export default async function AddProduct(props: Props) {
  const { id } = await props.params;

  const storeId = Number(id);

  if (isNaN(storeId)) {
    throw new Error("Invalid storeId");
  }

  return <AddProductPage storeId={storeId} />;
}

