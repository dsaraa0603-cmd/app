import { Footer } from "./components/footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SectionFirst } from "./components/section1";
import { SectionSecond } from "./components/section2";

export default function Home() {
  return (
    <div className="bg-[#FDF9F1] w-100% h-auto">
     <Header />
     <Hero />
     <SectionFirst />
     <SectionSecond />
     <Footer />
    </div>
  );
};
