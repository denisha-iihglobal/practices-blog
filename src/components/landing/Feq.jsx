import { useState } from "react";

export const FAQData = [
  {
    question: "What is stock video footage?",
    answer:
      "Stock video footage is pre-recorded digital video content shot by professionals. It can be used for a variety of projects and is great for filling in the gaps when stock photos don't quite fit the bill. Stock video footage can save time and money compared to shooting your custom video content.",
  },
  {
    question: "Do I have to attribute the creator?",
    answer: "Attribution depends on the license. Premium assets usually do not require attribution.",
  },
  {
    question: "Can I edit the videos from Freepik?",
    answer: "Yes, you can edit videos to fit your project needs.",
  },
  {
    question: "Can I use the videos on social media?",
    answer: "Yes, videos can be used on social media platforms.",
  },
  {
    question: "How can I get free stock video footage and motion graphics?",
    answer: "You can download free assets by using Freepik’s free license.",
  },
  {
    question: "What video format is suitable for my use?",
    answer: "MP4 is generally the most compatible format.",
  },
  {
    question: "Do you offer motion graphics and video templates?",
    answer: "Yes, motion graphics and templates are available.",
  },
];
  


const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="FAQContainer">
      <h2>Frequently Asked Questions</h2>

      <div>
        {FAQData.map((item, index) => {
          const isOpen = activeIndex === index;

          return (
            <div key={index} className="FAQItem">
              <button
                className="FAQQuestion"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                <span className="FAQIcon">{isOpen ? "−" : "+"}</span>
              </button>

              <div className={`FAQAnswer ${isOpen ? "open" : ""}`}>
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
