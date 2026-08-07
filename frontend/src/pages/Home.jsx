import Trusted from "@/components/Trusted";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonial";
import HowItWorks from "./HowItWorks";
import FAQ from "@/components/Faq";
import CTA from "@/components/Cta";
import Pricing from "@/components/Pricing";




function Home() {
    return (
        <>
            <div className="min-h-screen bg-black text-white bg-[radial-gradient(circle_at_top,#1f2937,#000)]">
                <Navbar />

                <section id="home">
                    <Hero />
                </section>

                <section id="technologies">
                    <Trusted />
                </section>

                <section id="how-it-works">
                    <HowItWorks />
                </section>

                <Features />

                <section id="testimonials">
                    <Testimonials />
                </section>

                <section id="pricing">
                    <Pricing />
                </section>

                <section id="faq">
                    <FAQ/>
                </section>

                <section id="cta">
                    <CTA />
                </section>

                <Footer />
            </div>

        </>
    )
}
export default Home;