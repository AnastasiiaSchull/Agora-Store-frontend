import Chat from "@/components/pages/chat/ChatPage";
import { Footer } from "@/components/ui/Footer";
import PageWrapper from "@/components/ui/PageWrapper";
import ResponsiveLayout from "@/components/ui/ResponsiveLayout";

export default function ChatPage() {
    return (
        <>
            <PageWrapper>
                <ResponsiveLayout>
                    <Chat />
                </ResponsiveLayout>
                <Footer />
            </PageWrapper>
        </>
    );
}
