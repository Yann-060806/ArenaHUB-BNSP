import React from "react";
import NavbarLanding from "../../components/NavbarLanding/NavbarLanding";
import Hero from "../../components/Hero/Hero";
import Testimoni from "../../components/Testimoni/Testimoni";
import About from "../../components/About/About";
import Features from "../../components/Features/Features";
import CTA from "../../components/CtaLanding/CtaLanding";
import FooterLanding from "../../components/FooterLanding/FooterLanding";

const LandingPage = () => {
  return (
    <div>
      <NavbarLanding />
      <section id="top">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="testimoni">
        <Testimoni />
      </section>
      <CTA />
      <FooterLanding />
    </div>
  );
};

export default LandingPage;
