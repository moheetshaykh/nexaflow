import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Proof } from "@/components/Proof";
import { Services } from "@/components/Services";
import { WateryBackdrop } from "@/components/WateryBackdrop";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-slate-950 text-zinc-100">
        <WateryBackdrop />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <Services />
            <Proof />
            <Process />
          </main>
          <Footer />
        </div>

        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
}
