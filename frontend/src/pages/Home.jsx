import { Link } from "react-router-dom";
import { ArrowCircle } from "../components/Icons.jsx";
import TopChoices from "../components/TopChoices.jsx";
import EditorialStory from "../components/EditorialStory.jsx";
import Impressions from "../components/Impressions.jsx";
import Community from "../components/Community.jsx";
import Footer from "../components/Footer.jsx";
import BottleSpecs from "../components/BottleSpecs.jsx";


export default function Home() {
  return (
    <>
      <section className="w-full" style={{ "--s": "min(26vw, 380px)" }}>
        <div className="relative z-10 overflow-hidden bg-panel" id="home">
          <img
            src="/hero2.png"
            alt="Leith Essence Extrait de Parfum"
            className="block aspect-[14/9] w-full object-cover object-top sm:aspect-[21/9]"
          />

          <div className="absolute bottom-4 left-4 flex flex-col gap-3 text-sm font-medium uppercase tracking-wide text-white sm:bottom-10 sm:left-10 sm:gap-4 sm:text-lg">
            <Link to="/shop" className="flex items-center gap-3 hover:opacity-70">
              Explore collection <ArrowCircle />
            </Link>
            <Link to="/shop" className="flex items-center gap-3 hover:opacity-70">
              Order now <ArrowCircle />
            </Link>
          </div>
        </div>
      </section>

      <section id="quiz" className="grid scroll-mt-14 grid-cols-[3fr_2fr] md:grid-cols-2">
        <div className="flex flex-col justify-center bg-panel px-4 py-8 sm:px-12 md:py-20">
          <h2 className="text-base font-semibold uppercase leading-tight tracking-tight sm:text-2xl md:text-3xl">
            Take our quiz and<br className="hidden sm:block" /> build your scent profile
          </h2>
          <p className="mt-3 max-w-md text-[10px] font-medium uppercase leading-relaxed sm:mt-5 sm:text-xs md:mt-6">
            Tell us all about the scents you love, we'll recommend options that fit your preferences,
            and re-take the quiz any time your mood changes.
          </p>
          <Link
            to="/quiz"
            className="mt-5 inline-flex min-h-10 w-fit items-center justify-center bg-accent px-4 text-[10px] font-semibold uppercase text-accent-fg transition hover:opacity-85 sm:mt-6 sm:min-h-11 sm:px-6 sm:text-[11px]"
          >
            Start the quiz
          </Link>
        </div>
        <img
          src="/quiz-banner.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full min-h-[220px] w-full object-cover md:min-h-[420px]"
        />
      </section>
      <TopChoices />
      <EditorialStory />
      <BottleSpecs />
      <Impressions />
      <Community />
      <Footer />
    </>
  );
}