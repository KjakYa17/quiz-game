import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import categoryData from "../data/categoryData";
import "../App.css";
import "../tailwind-output.css";
import { BookOpen, ShieldCheck} from "lucide-react";
import heroImg2 from "../assets/images/おはしもち.png";

export default function Learning() {
  const { language } = useLanguage();
  const { category } = useParams();

  const selectedData = category ? categoryData[category] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category]);

  return (
    <div className="learning-page">
      {/* Back button */}
      {selectedData && (
        <div className="back-button-container mb-4">
          <Link
            to="/learning"
            className="back-button px-4 py-2 bg-blue-400 rounded hover:bg-blue-500"
          >
            {language === "jp" ? "⏎ 戻る" : "⏎ Back"}
          </Link>
        </div>
      )}

      {/* Page title */}
      <h1 className="learning-title text-4xl font-bold mb-6 text-blue-500 text-center">
        {language === "jp" ? "学習カテゴリー" : "Learning Categories"}
      </h1>

      {/* Selected disaster details */}
      {selectedData && (
        <div
          className={`selected-category p-6 rounded-xl shadow-md mb-8 ${selectedData.color}`}
        >
          {/* Top image */}
          <div className="flex flex-wrap justify-center mb-4">
            {selectedData.imgTop1 && (
              <img
                src={selectedData.imgTop1}
                alt={`${selectedData[language].name} top 1`}
                className="w-80 sm:w-96 md:w-[32rem] lg:w-[36rem] rounded-2xl shadow-xl"
              />
            )}
          </div>

          {/* Title under image */}
          <h2 className="text-3xl font-bold mb-4 text-center">
            {selectedData[language].name}
          </h2>

          <p className="mb-4">{selectedData[language].desc}</p>

          <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 text-blue-700">
            <BookOpen className="w-6 h-6" />
            {language === "jp" ? "知識" : "Knowledge"}
          </h3>

          <p className="mb-6 text-xl leading-relaxed">
            {selectedData[language].knowledge}
          </p>

          <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 text-green-700">
            <ShieldCheck className="w-6 h-6" />
            {language === "jp" ? "対策のヒント" : "Tips"}
          </h3>

          <ul className="list-disc list-inside mb-4">
            {selectedData[language].tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>

          {/* Bottom images */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {[selectedData.img1, selectedData.img2, selectedData.img3, selectedData.img4]
              .filter(Boolean)
              .map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`${selectedData[language].name} ${idx + 1}`}
                  className="w-36 sm:w-48 md:w-46 lg:w-54 rounded-xl shadow-md"

                />
              ))}
          </div>
        </div>
      )}

      {/* Disaster boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {Object.keys(categoryData).map((key) => (
          <Link
            to={`/learning/${key}`}
            key={key}
            className={`disaster-card p-4 min-h-[200px] rounded-lg shadow-md flex flex-col items-center justify-center text-center hover:scale-105 transition-transform duration-200 ${
              key === category ? "border-4 border-blue-400" : ""
            } ${categoryData[key].color}`}
          >
            <img
              src={categoryData[key].img}
              alt={categoryData[key][language].name}
              className="mb-2 w-16 h-16 sm:w-20 sm:h-20"
            />
            <h2 className="text-2xl font-medium">
              {categoryData[key][language].name}
            </h2>
          </Link>
        ))}
      </div>

     {/* Safety Promise Section */}
<section className="promise-section">
  <p className="promise-text flex flex-wrap items-center justify-center gap-4 text-center">
    <ShieldCheck className="w-14 h-14 sm:w-16 sm:h-16 text-green-600 flex-shrink-0" />
    <span>
      {language === "jp"
        ? "地震や洪水などの災害が起こったときに、安全に避難できるよう5つのお約束しましょう！！"
        : "Let’s learn the 5 safety promises so you can evacuate safely during disasters like earthquakes and floods!"}
    </span>
  </p>
  <img src={heroImg2} alt="Safety Rules" className="promise-image" />
</section>
        
        

    </div>
  );
}
