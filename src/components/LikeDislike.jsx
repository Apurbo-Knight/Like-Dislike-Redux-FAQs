import React from "react";
import { useDispatch, useSelector } from "react-redux";
import FAQItem from "./FAQItem";
import {
  increaseDislikes,
  increaseLikes,
  reset,
} from "../redux/features/likeDislike/likeDislikeSlice";

const LikeDislike = () => {
  const { likes, dislikes } = useSelector((state) => state.likeDislike);

  const dispatch = useDispatch();

  const handleIncreaseLikes = () => {
    dispatch(increaseLikes());
  };

  const handleIncreaseDisikes = () => {
    dispatch(increaseDislikes());
  };

  const resetLikeDislikes = () => {
    dispatch(reset());
  };

  
  const faqs = [
  {
    question: "How was this FAQ animation built?",
    answer:
      "This FAQ was built in React using state, refs, and smooth height transitions. It behaves similarly to Webflow interactions but fully coded.",
  },
  {
    question: "What makes the opening and closing animation smooth?",
    answer:
      "I used a max-height animation and measured the content height with useRef. This allows the section to expand and collapse softly, just like auto-height animations in Webflow.",
  },
  {
    question: "Is this interaction created with any library?",
    answer:
      "No external library was used in this version. The animation is done using pure React, CSS transitions, and JavaScript DOM measurements.",
  },
  {
    question: "Can the animation duration be customized?",
    answer:
      "Yes! The duration is passed as a prop, so you can adjust the animation time (in milliseconds) for each FAQ item.",
  },
  {
    question: "Why did you build it manually instead of using Webflow?",
    answer:
      "I wanted full control inside my React project and to recreate Webflow-style interactions using code. This approach also improves performance and gives more flexibility.",
  }
];





  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-md max-w-md mx-auto rounded-lg p-8 space-y-4">
          <h1 className="text-2xl font-bold mb-5">Like/Disliker App</h1>

          <div>
            <p>
              Likes: <span className="text-green-500">{likes}</span>
            </p>
            <p>
              Dislikes: <span className="text-red-500">{dislikes}</span>
            </p>
          </div>

          <div className="space-x-4">
            <button
              onClick={handleIncreaseLikes}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700"
            >
              Add Like
            </button>
            <button
              onClick={handleIncreaseDisikes}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700"
            >
              Add DisLike
            </button>
            <button
              onClick={resetLikeDislikes}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-700"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="max-w-xl mx-auto mt-10">
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            duration={400} // animation time in ms (same as Webflow)
          />
        ))}
      </div>
      </div>

      
    </>
  );
};

export default LikeDislike;
