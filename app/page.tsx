"use client";

import { useEffect, useState } from "react";
import { PREMIERE_AT } from "@/lib/config";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import AboutBook from "@/components/AboutBook";
import ForWhom from "@/components/ForWhom";
import Contents from "@/components/Contents";
import Pricing from "@/components/Pricing";
import AuthorNote from "@/components/AuthorNote";
import AboutAuthor from "@/components/AboutAuthor";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  // Przedsprzedaż do momentu premiery (PREMIERE_AT w lib/config.ts), potem „Kup teraz”.
  // Sprawdzane w przeglądarce, więc działa bez ponownego wdrażania strony.
  const [preorderMode, setPreorderMode] = useState(true);
  useEffect(() => {
    const check = () => setPreorderMode(Date.now() < PREMIERE_AT.getTime());
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);
  const goToPricing = () =>
    document.getElementById("wybierz")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <Hero preorderMode={preorderMode} onCtaClick={goToPricing} />
      <hr className="hair" />
      <ProblemSection onCtaClick={goToPricing} />
      <AboutBook />
      <ForWhom />
      <Contents />
      <Pricing preorderMode={preorderMode} />
      <AuthorNote />
      <AboutAuthor />
      <FAQ />
      <FinalCTA preorderMode={preorderMode} />
      <hr className="hair" />
      <Footer />
    </main>
  );
}
