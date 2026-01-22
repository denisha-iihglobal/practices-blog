import VideoGenerator from "../../../public/images/background.jpg";
import VideoEditor from "../../../public/images/video-editor.webp";
import VideoTemplate from "../../../public/images/templates.avif";
import MotionGraphics from "../../../public/images/motion.webp";

export const CategoryList = [
  {
    name: "Video Template",
    img: VideoTemplate,
  },
  {
    name: "Video Generator",
    img: VideoGenerator,
  },
  {
    name: "Video Editor",
    img: VideoEditor,
  },
  {
    name: "Motion Graphics",
    img: MotionGraphics,
  },
];

const VideoClip = () => {
  return (
    <div className="VideoClipContainer">
      <div className="storiesHeader">
        <h1>Turn ideas into stories with high-quality videos</h1>
        <p className="pTagline">
          Whether you’re a marketer, content creator or, designer, Freepik’s
          video collection will meet your needs
        </p>
      </div>
       <div className="videoClipCategories">
            {CategoryList.map((cat, index) => (
              <div key={index} className="videoClipCategoryItem">
                <img src={cat.img} alt={cat.name} className="videoClipCategoryImage" />
                <h4 className="category-title">{cat.name}</h4>
              </div>
            ))}
          </div>
    </div>
  );
};

export default VideoClip;
