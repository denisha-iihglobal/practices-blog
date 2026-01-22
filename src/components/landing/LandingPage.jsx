import Hero from "./Hero";
import Stock from "./Stock"

const LandingPage = () => {
  return (
    <div style={{display:"flex", flexDirection:"column", gap:"5rem"}}>
     <Hero/>
     <Stock/>
    </div>
  );
};

export default LandingPage;