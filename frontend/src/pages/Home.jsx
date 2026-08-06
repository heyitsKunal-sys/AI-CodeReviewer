import Trusted from "@/components/Trusted";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Features from "@/components/Features";




function Home() {
    return (
        <>
            <div className="min-h-screen bg-black text-white bg-[radial-gradient(circle_at_top,#1f2937,#000)]">
                <Navbar />
                <Hero />
                <Trusted />
                <Features />
                <Footer />
            </div>

        </>
    )
}
export default Home;