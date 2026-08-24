import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import MatchDemo from "@/components/MatchDemo";
import AgentsDemo from "@/components/AgentsDemo";
import VideoDemo from "@/components/VideoDemo";
import Benefits from "@/components/Benefits";
import ZeroFriction from "@/components/ZeroFriction";
import UseCases from "@/components/UseCases";
import Comparison from "@/components/Comparison";
import Testimonials from "@/components/Testimonials";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <MatchDemo />
        <AgentsDemo />
        <VideoDemo />
        <Benefits />
        <ZeroFriction />
        <UseCases />
        <Comparison />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
