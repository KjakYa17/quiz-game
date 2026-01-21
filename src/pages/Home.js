import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "../App.css";
import "../tailwind-output.css"
import heroImg1 from "../assets/images/home1.png";
import earthquakeImg from "../assets/images/地震.png";
import tsunamiImg from "../assets/images/津波.png";
import typhoonImg from "../assets/images/台風.png";
import floodImg from "../assets/images/洪水.png";
import { StickyNote } from "lucide-react";



export default function Home() {
  const { language } = useLanguage();

  // Same data as your Learning page (4 items)
  const categories = [
    {
      id: 1,
      slug: "earthquake",
      name: { jp: "地震", en: "Earthquake" },
      img: earthquakeImg,
      class: "earthquake",
    },
    {
      id: 2,
      slug: "tsunami",
      name: { jp: "津波", en: "Tsunami" },
      img: tsunamiImg,
      class: "tsunami",
    },
    {
      id: 3,
      slug: "typhoon",
      name: { jp: "台風", en: "Typhoon" },
      img: typhoonImg,
      class: "typhoon",
    },
    {
      id: 4,
      slug: "flood",
      name: { jp: "洪水", en: "Flood" },
      img: floodImg,
      class: "flood",
    },
  ];

  // show only first 4 on homepage
  const previewCategories = categories.slice(0, 4);

  return (
    <div className="home-container">
      {/* Hero Section */}
  <section className="hero">
    <img src={heroImg1} alt="Hero" className="hero-image" />
  <div className="hero-text-box">
    <h1 className="hero-title">
      {language === "jp"
        ? "楽しく学んで、防災を知ろう！"
        : "Learn disaster preparedness in a fun way!"}
    </h1>
    <p className="hero-subtitle">
      {language === "jp"
        ? "留学生向けの学習サイトです。地震や災害に備えて、クイズで楽しく学びましょう。"
        : "A learning site for international students. Learn about disasters through fun quizzes!"}
    </p>
    <div className="hero-buttons">
      <Link to="/learning" className="button learn-btn">
        {language === "jp" ? "学習を始める" : "Start Learning"}
      </Link>
      <Link to="/quiz" className="button quiz-btn">
        {language === "jp" ? "クイズに挑戦！" : "Take a Quiz!"}
      </Link>
    </div>
  </div>
</section>


      {/* Learning Categories Preview */}
      <section className="categories">
        <h2 className="categories-title">
          {language === "jp" ? "学習カテゴリ（プレビュー）" : "Learning Categories (Preview)"}
        </h2>
        <div className="categories-grid">
          {previewCategories.map((cat) => (
            <Link
              to={`/learning/${cat.slug}`}
              key={cat.id}
              className={`category-card ${cat.class}`}
            >
              <img src={cat.img} alt={cat.name[language]} className="category-icon" />
              <h3 className="category-name">{cat.name[language]}</h3>
            </Link>
          ))}
        </div>

        <div className="see-more">
          <Link to="/learning" className="see-more-btn">
            {language === "jp" ? "もっと見る →" : "See More →"}
          </Link>
        </div>
        
      </section>

      
          {/* Note Section */}
<section className="note-section">
  <div className="note-box">
    <h2 className="note-title">
      <StickyNote className="note-icon" />
      {language === "jp" ? "このサイトについて" : "About This Website"}
    </h2>
    <p className="note-text">
      {language === "jp" ? (
        <>
          日本は地震や台風、洪水など、さまざまな災害が起こりやすい国です。
          日本で安全に生活するためには、災害に関する正しい知識を身につけることがとても大切です。<br />
          このサイトでは、留学生の皆さんが分かりやすく学べるように、重要な防災ポイントや行動の仕方をまとめています。
          クイズやイラストを通して、楽しく防災について学び、万が一のときに自分や周りの人の命を守れる力を身につけましょう。<br />
          このサイトが、皆さんの安全で安心な生活に少しでも役立てば幸いです。
        </>
      ) : (
        <>
          Japan is a country where natural disasters such as earthquakes, typhoons, and floods occur frequently.<br />
          To live safely in Japan, it is very important to have proper knowledge about disaster preparedness.<br />
          This website provides easy-to-understand information and important safety tips, especially for international students.<br />
          Through quizzes and illustrations, you can learn about disaster prevention in a fun and engaging way, and gain the skills to protect yourself and others in emergencies.<br />
          We hope this site will be helpful for your safe and comfortable life in Japan.
        </>
      )}
    </p>
  </div>
</section>


    </div>
  );
}
