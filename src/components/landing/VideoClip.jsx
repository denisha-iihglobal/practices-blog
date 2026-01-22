import video1 from "../../../public/images/video1.jpg";
import video2 from "../../../public/images/video2.jpg";
import video3 from "../../../public/images/video3.jpg";
import video4 from "../../../public/images/video4.jpg";
import video5 from "../../../public/images/video5.jpg";
import video6 from "../../../public/images/video6.jpg";
import video7 from "../../../public/images/video7.jpg";
import video8 from "../../../public/images/video8.jpg";

export const CategoryList = [
  {
    name: "Backgrounds and others",
    img: video1,
  },

  {
    name: "Nature",
    img: video3,
  },
  {
    name: "Events",
    img: video2,
  },
  {
    name: "Business and technology",
    img: video4,
  },
  {
    name: "Travel and places",
    img: video5,
  },
  {
    name: "People and emotions",
    img: video6,
  },
  {
    name: "Food and drinks",
    img: video7,
  },
  {
    name: "Sports and fitness",
    img: video8,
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
            <img
              src={cat.img}
              alt={cat.name}
              className="videoClipCategoryImage"
            />
            <h4 className="category-title">{cat.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoClip;
