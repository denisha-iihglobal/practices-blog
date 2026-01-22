import { de } from "zod/v4/locales";

export const StoriesData = [
  {
    icon: "⬇️",
    title: "Ready-to-download",
    description:
      "Save time and effort with videos made to be used on the spot. No need for additional editing.",
  },
  {
    icon: "📚",
    title: "Extensive free library",
    description:
      "Access thousands of high-quality, free videos available in a wide range of categories to fit any project.",
  },
  {
    icon: "💼",
    title: "Suitable for commercial use",
    description:
      "Create stories with worry-free licensing. All videos can be used for both personal and commercial purposes.",
  },
];

const Stories = () => {
  return (
    <div className="storiesContainer">
      <div>
        <h1>Turn ideas into stories with high-quality videos</h1>
        <p className="pTagline">
          Whether you’re a marketer, content creator or, designer, Freepik’s
          video collection will meet your needs
        </p>
      </div>
      <div className="storiesItems">
        {StoriesData.map((story, index) => (
          <div key={index} className="storyItem">
            <div className="storyIcon">{story.icon}</div>
            <div className="storyContent">
              <h3 className="storyTitle">{story.title}</h3>
              <p className="pTagline">{story.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Stories;
