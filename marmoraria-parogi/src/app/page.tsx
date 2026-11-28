import { Header } from "@/components/Header";
import { MobileCta } from "@/components/MobileCta";
import { Hero } from "@/components/sections/Hero";
import { Details } from "@/components/sections/Details";
import { Services } from "@/components/sections/Services";
import { Showroom } from "@/components/sections/Showroom";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Quote } from "@/components/sections/Quote";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        {/* A hero é sticky: a seção seguinte desliza por cima dela (transição em cortina). */}
        <Hero />
        <Details />
        <Services />
        <Showroom />
        <Portfolio />
        <Process />
        <Quote />
      </main>
      <Contact />
      <MobileCta />
    </>
  );
}
