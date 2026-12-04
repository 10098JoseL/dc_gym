import { ClubSection, ManifestoSection, StatsStrip } from "../components/site/ClubSection";
import ContactSection from "../components/site/ContactSection";
import HeroSection from "../components/site/HeroSection";
import MembershipSection from "../components/site/MembershipSection";
import { SiteFooter, SiteHeader } from "../components/site/SiteChrome";
import TrainingSection from "../components/site/TrainingSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <div className="tapes" aria-hidden="true">
          {["tape-a", "tape-b"].map((tape) => (
            <div className={`tape ${tape}`} key={tape}>
              <div>{"FUERZA ★ FUNCIONAL ★ BOXEO ★ A 2,926 m s. n. m. ★ ANDAHUAYLAS ★ ".repeat(4)}</div>
            </div>
          ))}
        </div>
        <StatsStrip />
        <ClubSection />
        <TrainingSection />
        <ManifestoSection />
        <MembershipSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
