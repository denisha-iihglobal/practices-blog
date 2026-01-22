import demoVideo from "../../../public/videos/heroBgVideo.mp4";
import Category from "./Category";
import "./hero.css";

const Hero = () => {
  return (
    <div>
    <div className="hero relative mx-auto w-full flex-col items-start mt-20 mb-10 rounded-xl">
      <div>
        <video
          autoPlay
          loop
          muted
          className="w-[1536px] h-[320px] object-cover absolute"
        >
          <source src={demoVideo} type="video/mp4" autoPlay loop muted />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text Content */}
      <div className="absolute z-10 flex flex-col items-center justify-center h-full text-white text-center px-4 hero-content">
        <p className="text-sm opacity-80">Home / Videos</p>
        <h1 className="text-5xl font-bold mt-2">Free stock video footage</h1>
        <p className="mt-3 text-lg max-w-xl">
          Find stunning royalty-free footage and motion graphics
        </p>
        <input placeholder="Search for videos..." className="hero-input" />
      </div>
    </div>
    <Category/>
    </div>
  );
};

export default Hero;
