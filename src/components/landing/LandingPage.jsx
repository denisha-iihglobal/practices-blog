import FAQ from "./Feq";
import Footer from "./Footer";
import Hero from "./Hero";
import Stock from "./Stock"
import Stories from "./Stories";
import VideoClip from "./VideoClip";

const LandingPage = () => {
  return (
    <div style={{display:"flex", flexDirection:"column", gap:"5rem", paddingBottom:"2rem"}}>
     <Hero/>
     <Stock/>
     <Stories />
     <VideoClip />
     <FAQ />
     <Footer />
    </div>
  );
};

export default LandingPage;