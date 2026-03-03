import Image from "next/image";
import HomePage from "./Home";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div className=" min-h-screen i bg-zinc-50 font-sans dark:bg-black">

      <Header />
      <HomePage />
      <Footer />
    </div>
  );
}
