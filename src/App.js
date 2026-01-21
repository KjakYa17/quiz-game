import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Learning from "./pages/Learning";
import Quiz from "./pages/Quiz";
import QuizLevel from "./pages/QuizLevel";

import beginner from "./data/beginner";
import intermediate from "./data/intermediate";
import advanced from "./data/advanced";

import { LanguageProvider } from "./context/LanguageContext";
import './tailwind-output.css';
import './App.css';

export default function App() {
  const levels = { beginner, intermediate, advanced };

  return (
    <LanguageProvider>
      <Router>
        <div className="bg-[#ffffff] min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learning/:category?" element={<Learning />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route
                path="/quiz/:level/:category?"
                element={<QuizLevel levels={levels} />}
              />
            </Routes>
          </main>
          <footer className="text-center text-gray-600 py-6 border-t border-gray-200">
            © 2025 防災 Quiz. All rights reserved.
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
}
