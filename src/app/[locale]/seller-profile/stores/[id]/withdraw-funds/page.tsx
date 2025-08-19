import api from "@/utils/axios";
import {Store} from "@/services/fetch-stores";
import WithdrawFunds from "@/components/pages/seller-profile/WithdrawFunds";

type Props={
    id: string;
}

async function WithdrawFundsPage(props: {params: Promise<Props>} ) {
    const params = await props.params;
    const response = await api.get(`/api/stores/${params.id}`);
    const store: Store = response.data;
    const storeId = Number(store.id);
    return (
        <div>
            <WithdrawFunds id={storeId} store={store} />
        </div>

    )
}
export default WithdrawFundsPage;