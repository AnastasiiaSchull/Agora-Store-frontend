import {Footer} from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import TrackOrder from "@/components/pages/account/TrackOrder";
import {GetOrderDetails} from "@/services/order";
import BasketServer from "@/components/pages/basket/BasketServer";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import api from "@/utils/axios";
import {OrderItemFull} from "@/types/seller-profile";

type Params = {
    orderItemId: string;
}

async function TrackOrderPage(props: { params: Promise<Params> }){
    const params = await props.params;
    const orderItemId = params.orderItemId;
    const orderItemNumber = Number(orderItemId);
    const response = await api.get(`/api/order/get-order-details/${orderItemNumber}`);
    let orderDetails : OrderItemFull;
    orderDetails = response.data;

    return (
        <PageWrapper>
            <ResponsiveLayout>
                <TrackOrder orderItem={orderDetails}></TrackOrder>
            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>
    );
}
export default TrackOrderPage;