import StoresPage from '@/components/pages/seller-profile/StoresPage';

type Props = {
    id: string;
};

export default async function Page(props: { params: Promise<Props> }) {
  const params = await props.params;
  const storeId = Number(params.id);
  return <StoresPage storeId={storeId} />;
}