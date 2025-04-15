import StoresPage from '@/components/pages/seller-profile/StoresPage';

type Props = {
  params: {
    id: string;
  };
};

export default function Page({ params }: Props) {
  const storeId = Number(params.id);
  return <StoresPage storeId={storeId} />;
}