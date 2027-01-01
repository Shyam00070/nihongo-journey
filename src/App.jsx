import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LevelPage from "./pages/LevelPage";
import ScrollToTop from "./components/ScrollToTop";
import Hiragana from "./pages/Hiragana";
import Katakana from "./pages/Katakana";
import Vocabulary from "./pages/Vocabulary";
import Grammar from "./pages/Grammar";
import LessonVocabulary from "./pages/LessonVocabulary";
import GrammarLesson from "./pages/GrammarLessons";
import Kanji from "./pages/Kanji";
import KanjiLesson from "./pages/KanjiLessons";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider } from "./context/authContext";
import Progress from "./pages/Progress";
import Resources from "./pages/Resources";


function Home() {
  return (
    <div className="App bg-[#F8F6F2]">
      <Navbar />
      <Hero />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <ScrollToTop />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/n5" element={<LevelPage level="N5" />} />
        <Route path="/n4" element={<LevelPage level="N4" />} />
        <Route path="/n3" element={<LevelPage level="N3" />} />
        <Route path="/n2" element={<LevelPage level="N2" />} />
        <Route path="/n1" element={<LevelPage level="N1" />} />

        <Route path="/hiragana" element={<Hiragana/>} />
        <Route path="/katakana" element={<Katakana />} />
    

        <Route path="/progress" element={<Progress />} />
        <Route path="/resources" element={<Resources />} />


        <Route path="/vocabulary/:level" element={<Vocabulary />} />

        <Route
          path="/vocabulary/:level/:lessonNumber"
          element={<LessonVocabulary />}
        />

        <Route path="/grammar/:level" element={<Grammar />} />

        <Route
          path="/grammar/:level/:lessonNumber"
          element={<GrammarLesson />}
        />


        <Route path="/kanji/:level" element={<Kanji />} />
        <Route path="/kanji/:level/:lessonNumber" element={<KanjiLesson />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
