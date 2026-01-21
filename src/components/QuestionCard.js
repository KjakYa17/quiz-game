import React, { useState } from "react";
import categoryData from "../data/categoryData";

export default function QuestionCard({
  question,
  lang,
  category,
  currentIndex,
  total,
  onPrev,
  onNext,
  onStop,
  isLastQuestion,
}) {
  const [selected, setSelected] = useState(null);

  // Category info (image + color)
  const cat = categoryData[category];
  const image =
    cat?.[`img${currentIndex + 1}`] || cat?.imgTop1 || cat?.img || "/images/default.jpg";

  const options = lang === "jp" ? question.options_jp : question.options_en;

  return (
    <div className="w-full flex justify-center mt-16">
      <div
        className="bg-gradient-to-br from-green-100 via-teal-50 to-green-200 border border-green-200 
                   shadow-lg rounded-3xl p-6 w-full max-w-2xl transition-all duration-300 hover:shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex justify-between items-center mb-5">
          <span className="text-sm text-gray-600">
            🌿 Question {currentIndex + 1} / {total}
          </span>
          <button
            onClick={onStop}
            className="bg-red-400 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm shadow-md transition-transform active:scale-95"
          >
            Stop Quiz ✋
          </button>
        </div>

        {/* Category image */}
        {image && (
          <div className="w-full flex justify-center mb-6">
            <img
              src={image}
              alt={`${category}`}
              className="rounded-2xl shadow-md border border-green-300 w-full max-h-56 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Question */}
        <h3 className="text-xl font-semibold text-gray-800 text-center mb-6">
          {lang === "jp" ? question.question_jp : question.question_en}
        </h3>

        {/* Options */}
        <ul className="space-y-4">
          {options.map((opt, idx) => (
            <li
              key={idx}
              onClick={() => setSelected(idx)}
              className={`p-4 text-base font-medium rounded-2xl border cursor-pointer transition-all duration-300 
              ${
                selected === idx
                  ? "bg-gradient-to-r from-green-300 to-teal-300 border-green-500 text-gray-900 shadow-md scale-[1.02]"
                  : "bg-white border-green-200 text-gray-700 hover:bg-green-100 hover:border-green-300 hover:scale-[1.01]"
              }`}
            >
              {opt}
            </li>
          ))}
        </ul>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={() => {
              setSelected(null);
              onPrev();
            }}
            disabled={currentIndex === 0}
            className={`px-5 py-2 rounded-xl font-medium shadow-sm transition-all duration-300 active:scale-95 ${
              currentIndex === 0
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-green-200 hover:bg-green-300 text-gray-800"
            }`}
          >
            ← Previous
          </button>

          <button
            onClick={() => {
              setSelected(null);
              if (!isLastQuestion) onNext();
              else onStop();
            }}
            className={`px-5 py-2 rounded-xl font-medium shadow-sm transition-all duration-300 active:scale-95 ${
              isLastQuestion
                ? "bg-red-400 hover:bg-red-500 text-white"
                : "bg-green-200 hover:bg-green-300 text-gray-800"
            }`}
          >
            {isLastQuestion ? "Finish" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
