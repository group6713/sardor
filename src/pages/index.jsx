import { useRef, useState } from "react";
import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";
import { buildTripPlan } from "@/lib/recommend";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TripForm from "@/components/TripForm";
import ResultsView from "@/components/ResultsView";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  const { t } = useLanguage();
  const [plan, setPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const resultsRef = useRef(null);

  function handlePlan(formValues) {
    setIsGenerating(true);
    setTimeout(() => {
      const newPlan = buildTripPlan(formValues);
      setPlan(newPlan);
      setIsGenerating(false);
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 600);
  }

  return (
    <>
      <Head>
        <title>{`${t("brand")} — ${t("tagline")}`}</title>
        <meta name="description" content={t("hero_subtitle")} />
      </Head>

      <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <main className="flex-1">
          <Hero />

          <section id="planner" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
            <TripForm onPlan={handlePlan} isGenerating={isGenerating} />
          </section>

          {plan && (
            <section ref={resultsRef} className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
              <ResultsView plan={plan} onEdit={() => setPlan(null)} />
            </section>
          )}

          <HowItWorks />
        </main>
        <Footer />
      </div>
    </>
  );
}
