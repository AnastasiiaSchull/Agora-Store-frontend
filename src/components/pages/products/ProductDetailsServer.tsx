import { GetProduct, getSimilarProducts } from "@/services/products";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/pages/products/ProductDetailsClient";

export default async function ProductDetailsServer({ id }: { id: string }) {
  const product = await GetProduct(id);
  if (!product) return notFound();

  const similar = await getSimilarProducts(Number(id));

  return <ProductDetailsClient product={product} similar={similar} />;
}
