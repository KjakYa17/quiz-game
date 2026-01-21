import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import categoryData from "../data/categoryData";
import { useLanguage } from "../context/LanguageContext";
import { Trophy, Home, RefreshCcw } from "lucide-react";

export default function QuizLevel({ levels, characterImgs }) {
  const { level } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();

  const levelOrder = ["beginner", "intermediate", "advanced"];
  const levelNames = {
    beginner: { jp: "初級", en: "Beginner" },
    intermediate: { jp: "中級", en: "Intermediate" },
    advanced: { jp: "上級", en: "Advanced" },
  };

  const buttonText = {
    stop: { jp: "クイズを終了", en: "Stop Quiz" },
    back: { jp: "⏎ 学習ページへ戻る", en: "⏎ Back to Learning" },
    next: { jp: "次へ", en: "Next" },
    home: { jp: "ホームに戻る", en: "Go Home" },
    retry: { jp: "もう一度挑戦", en: "Try Again" },
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answersRecord, setAnswersRecord] = useState([]);

  // Shuffle helper
  const shuffleArray = (array) =>
    array
      .map((a) => [Math.random(), a])
      .sort((a, b) => a[0] - b[0])
      .map((a) => a[1]);

  // 🧠 Memoized questions (fixes ESLint warning)
  const questions = useMemo(() => {
    const levelData = levels[level];
    if (!levelData) return [];

    const categoryArray = Object.values(levelData);
    let allQuestions = [];
    categoryArray.forEach((cat) => {
      if (cat.questions) allQuestions.push(...cat.questions);
    });

    return shuffleArray(allQuestions).slice(0, 10);
  }, [level, levels]);

  // Reset quiz when level or questions change
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswersRecord([]);
  }, [questions]);

  // Character expression image
  const getCharacterImg = () => {
    if (!characterImgs || questions.length === 0) return "";
    const percentage = (score / questions.length) * 100;

    if (percentage >= 80) return characterImgs.happy || "";
    if (percentage >= 50) return characterImgs.neutral || "";
    return characterImgs.sad || "";
  };

  // Answer selection
  const handleAnswer = (index) => {
    const correct = index === questions[currentIndex].answer;
    if (correct) setScore((prev) => prev + 1);

    setAnswersRecord((prev) => [
      ...prev,
      {
        question: questions[currentIndex],
        selected: index,
        correct,
      },
    ]);

    setSelectedAnswer(index);

    setTimeout(() => {
      setSelectedAnswer(null);
      setCurrentIndex((prev) => prev + 1);
    }, 500);
  };

  // Stop quiz
  const handleStopQuiz = () => {
    if (
      window.confirm(
        language === "jp"
          ? "本当にクイズを終了しますか？進行状況は失われます。"
          : "Are you sure you want to stop the quiz? Your progress will be lost."
      )
    ) {
      navigate(-1);
    }
  };

  // If no questions
  if (!questions || questions.length === 0) {
    return (
      <div className="p-6 text-center">
        {language === "jp"
          ? "このレベルの問題は見つかりません。"
          : "No questions found for this level."}
      </div>
    );
  }

  // Result screen
  if (currentIndex >= questions.length) {
    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 70;

    const currentIndexLevel = levelOrder.indexOf(level);
    const nextLevel =
      currentIndexLevel < levelOrder.length - 1
        ? levelOrder[currentIndexLevel + 1]
        : null;

    const isAdvancedLevel = level === "advanced";

    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
          <h2 className="text-3xl font-bold">
            {language === "jp" ? "クイズ終了！" : "Quiz Finished!"}
          </h2>
          <p className="text-xl text-gray-700">
            {language === "jp" ? "スコア" : "Score"}: {score} / {questions.length} (
            {Math.round(percentage)}%)
          </p>
          <p className="text-lg text-gray-600">
            {passed
              ? isAdvancedLevel
                ? language === "jp"
                  ? "🎊 素晴らしい！上級レベルを完全クリアしました！"
                  : "🎊 Amazing! You fully completed the advanced level!"
                : language === "jp"
                ? "✨ よくできました！合格です！"
                : "✨ Great job! You passed!"
              : language === "jp"
              ? "もう一度復習して再挑戦しましょう！"
              : "Review and try again!"}
          </p>
        </div>

        <div className="space-y-6">
          {answersRecord.map((record, i) => (
            <div key={i} className="bg-white shadow rounded-xl p-4 flex gap-4">
              {record.question.img && (
                <img
                  src={record.question.img}
                  className="w-32 h-32 object-cover rounded-xl"
                  alt={`Question ${i + 1} visual`}
                />
              )}
              <div className="flex-1">
                <h3 className="font-bold mb-1">{record.question.question_jp}</h3>
                <p className="text-gray-700 mb-2">{record.question.question_en}</p>
                <p className={record.correct ? "text-green-600" : "text-red-600"}>
                  {language === "jp" ? "あなたの回答：" : "Your answer:"}{" "}
                  {record.question.options_jp[record.selected]} /{" "}
                  {record.question.options_en[record.selected]}
                </p>
                {!record.correct && (
                  <p className="text-green-600">
                    {language === "jp" ? "正解：" : "Correct:"}{" "}
                    {record.question.options_jp[record.question.answer]} /{" "}
                    {record.question.options_en[record.question.answer]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {getCharacterImg() && (
          <div className="text-center mt-8">
            <img
              src={getCharacterImg()}
              className="w-32 h-32 mx-auto"
              alt="Character result"
            />
          </div>
        )}

        {/* 🎯 Buttons side-by-side */}
        <div className="text-center mt-6 flex justify-center gap-4 flex-wrap">
          {passed && nextLevel ? (
            <button
              onClick={() => navigate(`/quiz/${nextLevel}`)}
              className="bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2"
            >
              {language === "jp"
                ? `次へ：${levelNames[nextLevel].jp}`
                : `Next: ${levelNames[nextLevel].en} →`}
            </button>
          ) : passed && isAdvancedLevel ? (
            <button
              onClick={() => navigate("/")}
              className="bg-green-500 text-white px-6 py-3 rounded-xl flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              {buttonText.home[language]}
            </button>
          ) : (
            !passed && (
              <>
                <button
  onClick={() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswersRecord([]);
  }}
  className="bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2"
>

                  <RefreshCcw className="w-5 h-5" />
                  {buttonText.retry[language]}
                </button>

                <button
                  onClick={() => navigate(`/learning/${level}`)}
                  className="bg-red-500 text-white px-6 py-3 rounded-xl"
                >
                  {buttonText.back[language]}
                </button>
              </>
            )
          )}
        </div>
      </div>
    );
  }

  // Question screen
  const q = questions[currentIndex];
  const categoryImg = categoryData[q.category]?.img1;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="bg-white shadow-xl rounded-3xl p-8 mb-6">
        {categoryImg && (
          <img
            src={categoryImg}
            alt={`Category ${q.category}`}
            className="w-full h-48 object-cover rounded-2xl mb-4"
          />
        )}

        <h2 className="text-2xl font-bold mb-2">{q.question_jp}</h2>
        <h3 className="text-xl text-gray-700 mb-6">{q.question_en}</h3>

        <div className="grid gap-4">
          {q.options_jp.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className={`p-4 rounded-xl border font-medium transition
                ${
                  selectedAnswer === idx
                    ? "bg-green-300 border-green-500"
                    : "bg-gray-100 border-gray-300 hover:bg-green-100"
                }`}
            >
              {option} / {q.options_en[idx]}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-6 text-gray-600">
          <span>
            {language === "jp"
              ? `質問 ${currentIndex + 1} / ${questions.length}`
              : `Question ${currentIndex + 1} / ${questions.length}`}
          </span>

          <button
            onClick={handleStopQuiz}
            className="bg-gray-400 hover:bg-red-500 text-white px-4 py-2 rounded-xl"
          >
            {buttonText.stop[language]}
          </button>
        </div>
      </div>
    </div>
  );
}
