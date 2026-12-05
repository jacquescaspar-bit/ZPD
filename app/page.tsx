import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Nav from "@/Nav";
import Hero from "@/Hero";
import ZPDDefinitionSection from "@/ZPDDefinitionSection";
import EnrolCta from "@/EnrolCta";
import PageShell from "@/components/PageShell";
import OfferBanner from "@/components/OfferBanner";

const Features = dynamic(() => import("@/Features"));
const Testimonials = dynamic(() => import("@/Testimonials"));
const BackToTop = dynamic(() => import("@/BackToTop"));

const HOME_DESCRIPTION =
  "SI-personalised tutoring from classroom-active teachers. Start with a $110 Discovery Session.";

export const metadata: Metadata = {
  description: HOME_DESCRIPTION,
  openGraph: {
    description: HOME_DESCRIPTION,
  },
  twitter: {
    description: HOME_DESCRIPTION,
  },
};

const Home = () => (
  <PageShell>
    <OfferBanner />
    <Nav />
    <Hero />
    <Features />
    <ZPDDefinitionSection />
    <Testimonials />
    <EnrolCta />
    <BackToTop />
  </PageShell>
);

export default Home;
