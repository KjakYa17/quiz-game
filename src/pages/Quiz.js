import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "../tailwind-output.css";
import "../App.css";

import quizTop from "../assets/images/quiz-top.png";
import quizFooter from "../assets/images/quiz-footer.jpeg";
import beginnerImg from "../assets/images/初級.jpeg";
import intermediateImg from "../assets/images/中級.jpeg";
import advancedImg from "../assets/images/上級.jpeg";

export default function Quiz() {
  const { language } = useLanguage();

  const levels = [
    {
      path: "/quiz/beginner",
      jp: "初級",
      en: "Beginner",
      bgColor: "bg-green-500",
      hoverColor: "hover:bg-green-600",
      textSize: "text-3xl",
      img: beginnerImg,
    },
    {
      path: "/quiz/intermediate",
      jp: "中級",
      en: "Intermediate",
      bgColor: "bg-yellow-500",
      hoverColor: "hover:bg-yellow-600",
      textSize: "text-3xl",
      img: intermediateImg,
    },
    {
      path: "/quiz/advanced",
      jp: "上級",
      en: "Advanced",
      bgColor: "bg-red-500",
      hoverColor: "hover:bg-red-600",
      textSize: "text-3xl",
      img: advancedImg,
    },
  ];

  return (
    <div className="pt-20 px-6 md:px-20 max-w-5xl mx-auto text-center">
      {/* Top image */}
      <img
        src={quizTop}
        alt="Quiz Top"
        className="mx-auto mb-10 w-1/2 object-contain rounded-2xl"
      />

      {/* Title */}
      <h1 className="text-3xl font-bold mb-10">
        {language === "jp" ? "クイズレベルを選択してください" : "Select Quiz Level"}
      </h1>

      {/* Level buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {levels.map((level) => (
          <Link
            key={level.path}
            to={level.path}
            className={`flex flex-col items-center justify-center text-white font-semibold px-6 py-6 rounded-2xl transform hover:scale-105 transition ${level.bgColor} ${level.hoverColor} ${level.textSize} text-shadow`}
          >
            <img
              src={level.img}
              alt={`${level.en} quiz`}
              className="w-20 h-30 mb-4 object-contain rounded-xl"
            />
            {language === "jp" ? level.jp : level.en}
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-10">
        <img
          src={quizFooter}
          alt="Quiz Footer"
          className="mx-auto mb-4 w-32 object-contain rounded-xl"
        />
        <p className="text-gray-600 text-lg">
          {language === "jp"
            ? "各レベルのクイズで防災知識を楽しく学びましょう！"
            : "Learn disaster preparedness in a fun way with quizzes at each level!"}
        </p>
      </div>
    </div>
  );
}
