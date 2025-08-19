import ResponsiveLayout from "@/components/ui/ResponsiveLayout";
import BasketServer from "@/components/pages/basket/BasketServer";
import {Footer} from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import Image from "next/image";
import {getTranslations} from "next-intl/server";

async function FailedPayment(){
    const t = await getTranslations("Error");
    return (

        <PageWrapper>
            <ResponsiveLayout>
                <div style={{ display: "flex", justifyContent: "center",alignItems: "center", flexDirection: "column" }}>
                    <Image src="/images/Error.png" alt={"lol"} width={150} height={150}/>
                    <h1>{t("Payment went wrong, try later")}</h1>
                </div>

            </ResponsiveLayout>
            <Footer/>
        </PageWrapper>
    )
}
export default FailedPayment;