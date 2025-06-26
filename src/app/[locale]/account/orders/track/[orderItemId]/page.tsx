import Navbar from "@/components/ui/Navbar";
import YourOrders from "@/components/pages/account/YourOrders";
import {Footer} from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import TrackOrder from "@/components/pages/account/TrackOrder";
import {GetOrderDetails} from "@/services/order";

type Params = {
    orderItemId: string;
}

async function TrackOrderPage(props: { params: Promise<Params> }){
    const params = await props.params;
    const orderItemId = params.orderItemId;
    const orderItemNumber = Number(orderItemId);
    const orderItem = await GetOrderDetails(orderItemNumber);
    return (
        <PageWrapper>
            <Navbar/>
                <TrackOrder orderItem={orderItem}></TrackOrder>
            <Footer/>
        </PageWrapper>
    );
}
export default TrackOrderPage;