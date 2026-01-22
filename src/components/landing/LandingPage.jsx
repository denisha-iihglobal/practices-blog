import Hero from "./Hero";
import Stock from "./Stock"
import Stories from "./Stories";
import VideoClip from "./VideoClip";

const LandingPage = () => {
  return (
    <div style={{display:"flex", flexDirection:"column", gap:"5rem"}}>
     <Hero/>
     <Stock/>
     <Stories />
     <VideoClip />
    </div>
  );
};

export default LandingPage;