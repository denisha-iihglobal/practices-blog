import VideoGenerator from "../../../public/images/video-generator.avif";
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

const Category = () => {
  return (
    <div className="category">
      {CategoryList.map((cat, index) => (
        <div key={index} className="category-item">
          <img src={cat.img} alt={cat.name} className="category-image" />
          <h4 className="category-title">{cat.name}</h4>
        </div>
      ))}
    </div>
  );
};

export default Category;
