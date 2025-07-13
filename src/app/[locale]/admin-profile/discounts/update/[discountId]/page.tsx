import UpdateDiscount from "@/components/pages/admin-profile/UpdateDiscount"; 

type Props = {
  discountId: string;
};

async function UpdateDiscountPage(props: { params: Promise<Props> }) {
  const params = await props.params;

  return <UpdateDiscount discountId={params.discountId} />;
}

export default UpdateDiscountPage;
