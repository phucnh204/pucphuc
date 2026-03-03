import ChatBox from "@/components/ChatBox";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
        <Header/>
        <main className="">{children}</main>
        <Footer/>
        <ChatBox/>
      </>
  );
}
