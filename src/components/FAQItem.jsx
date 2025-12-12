import React, { useState, useRef } from "react";

const FAQItem = ({ question, answer, duration = 300 }) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);

  return (
    <div className="faq-item border-b py-3">
      {/* QUESTION */}
      <button
        className="w-full text-left font-semibold text-[18px] flex justify-between"
        onClick={() => setOpen(!open)}
      >
        {question}
        <span>{open ? "−" : "+"}</span>
      </button>

      {/* ANSWER WITH ANIMATION */}
      <div
        ref={contentRef}
        style={{
          maxHeight: open ? contentRef.current?.scrollHeight : 0,
          overflow: "hidden",
          transition: `max-height ${duration}ms ease`,
        }}
      >
        <p className="text-gray-600 mt-2">{answer}</p>
      </div>
    </div>
  );
};

export default FAQItem;
