import Stock1 from "../../../public/videos/stock2.mp4";
import Stock2 from "../../../public/videos/stock1.mp4";
import Stock3 from "../../../public/videos/stock3.mp4";
import Stock4 from "../../../public/videos/stock4.mp4";
import Stock5 from "../../../public/videos/stock5.mp4";
import Stock6 from "../../../public/videos/stock6.mp4";
import Stock7 from "../../../public/videos/stock7.mp4";
import Stock8 from "../../../public/videos/stock8.mp4";

export const VideoList = [
  { src: Stock1 },
  { src: Stock2 },
  { src: Stock3 },
  { src: Stock4 },
  { src: Stock5 },
  { src: Stock6 },
  { src: Stock7 },
  { src: Stock8 },
];

const Stock = () => {
  return (
    <div className="stockContainer">
      <h1>Discover Freepik's free stock videos</h1>
      <div className="stockVideos">
        {VideoList.map((item, index) => (
          <div key={index}>
            <video
              className="video-object-cover"
              muted
              loop
              preload="metadata"
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
              }}
            >
              <source src={item.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stock;
