import ChatBox from "@/components/ChatBox";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

export default function SanPhamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <ChatBox/>
    </>
  );
}
