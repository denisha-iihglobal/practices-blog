import Hero from "./Hero";
import Stock from "./Stock"
import Stories from "./Stories";

const LandingPage = () => {
  return (
    <div style={{display:"flex", flexDirection:"column", gap:"5rem"}}>
     <Hero/>
     <Stock/>
     <Stories />
    </div>
  );
};

export default LandingPage;