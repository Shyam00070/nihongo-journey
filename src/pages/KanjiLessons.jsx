
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Navbar from "../components/Navbar";

function KanjiLessons() {
  const { level, lessonNumber } = useParams();

  const [lesson, setLesson] = useState(null);
  const [expandedItem, setExpandedItem] = useState(null);
  const [progress, setProgress] = useState({});
  const [error, setError] = useState("");
  const [savingItem, setSavingItem] = useState(null);

  // Fetch Kanji lesson and saved progress
  useEffect(() => {
    const fetchData = async () => {
      try {
        setError("");

        const [lessonResponse, progressResponse] = await Promise.all([
          fetch(
            `http://localhost:5000/api/kanji/${level}/${lessonNumber}`
          ),
          fetch(`http://localhost:5000/api/progress/${level}`, {
            credentials: "include",
          }),
        ]);

        if (!lessonResponse.ok) {
          throw new Error("Unable to fetch Kanji lesson");
        }

        if (!progressResponse.ok) {
          throw new Error("Unable to fetch saved progress");
        }

        const lessonData = await lessonResponse.json();
        const progressData = await progressResponse.json();

        setLesson(lessonData);

        // Find saved progress for this Kanji lesson
        const savedLesson = progressData.progress.find(
          (record) =>
            record.category === "kanji" &&
            record.lessonNumber === Number(lessonNumber)
        );

        // Restore saved status for each Kanji
        const savedStatuses = {};

        if (savedLesson) {
          savedLesson.items.forEach((item) => {
            savedStatuses[item.itemId] = item.status;
          });
        }

        setProgress(savedStatuses);

      } catch (err) {
        console.error("Fetch Kanji progress error:", err);
        setError(err.message);
      }
    };

    fetchData();
  }, [level, lessonNumber]);

  // Expand or collapse Kanji details
  const handleClick = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  // Update Kanji progress in MongoDB
  const updateProgress = async (item, status) => {
    try {
      setError("");
      setSavingItem(item._id);

      const response = await fetch(
        "http://localhost:5000/api/progress/item",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            level: level.toUpperCase(),
            category: "kanji",
            lessonNumber: Number(lessonNumber),
            itemId: item._id,
            status: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update Kanji progress"
        );
      }

      // Update UI after successful database save
      setProgress((prev) => ({
        ...prev,
        [item._id]: status,
      }));

    } catch (err) {
      console.error("Update Kanji progress error:", err);
      setError(err.message);
    } finally {
      setSavingItem(null);
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#F8F6F2]">
        <Navbar />
        <p className="p-12">Loading...</p>
        {error && (
          <p className="px-12 text-red-600">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      <Navbar />

      <div className="p-12">
        <h1 className="text-4xl font-bold text-[#252220]">
          Lesson {lesson.lessonNumber}
        </h1>

        <h2 className="text-2xl text-[#B83A3A] mt-2">
          {lesson.title}
        </h2>

        <p className="mt-2 text-[#756D68]">
          {lesson.kanji.length} kanji
        </p>

        {error && (
          <p className="mt-5 text-red-600">{error}</p>
        )}

        <div className="mt-8">
          {lesson.kanji.map((item) => (
            <div
              key={item._id}
              className="mb-4 p-5 bg-[#FFFEFC] rounded-xl border border-[#E8E2DA]"
            >
              {/* Kanji and Stroke Count */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-6xl font-bold text-[#252220]">
                    {item.character}
                  </h3>

                  <p className="mt-2 text-[#756D68]">
                    {item.meanings.join(", ")}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[#756D68]">
                    <span className="font-semibold">Strokes:</span>{" "}
                    {item.strokes}
                  </p>

                  <div
                    onClick={() => handleClick(item._id)}
                    className="mt-3 inline-block bg-[#F3D9D7] p-3 rounded-full text-[#B83A3A] cursor-pointer hover:bg-[#B83A3A] hover:text-[#F3D9D7] transition-colors duration-300"
                  >
                    <ChevronDown
                      size={24}
                      className={`transition-transform duration-300 ${
                        expandedItem === item._id ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Progress Buttons */}
              <div className="flex flex-wrap gap-3 mt-5">
                {[
                  { label: "Learning", value: "learning" },
                  { label: "Learned", value: "learned" },
                  {
                    label: "Needs Revision",
                    value: "needs_revision",
                  },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    disabled={savingItem === item._id}
                    onClick={() => updateProgress(item, option.value)}
                    className={`px-5 py-2 rounded-full border transition ${
                      progress[item._id] === option.value
                        ? "bg-[#B83A3A] text-white border-[#B83A3A]"
                        : "bg-white text-[#756D68] border-[#E2D8CC] hover:border-[#B83A3A] hover:text-[#B83A3A]"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {savingItem === item._id && (
                <p className="text-sm text-[#9A918B] mt-2">
                  Saving...
                </p>
              )}

              {/* Expanded Kanji Details */}
              {expandedItem === item._id && (
                <div className="mt-5 pt-4 border-t border-[#E8E2DA]">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-[#B83A3A]">
                        Onyomi
                      </h4>

                      <p className="mt-2 text-[#252220]">
                        {item.onyomi?.length > 0
                          ? item.onyomi.join(" ・ ")
                          : "—"}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-[#B83A3A]">
                        Kunyomi
                      </h4>

                      <p className="mt-2 text-[#252220]">
                        {item.kunyomi?.length > 0
                          ? item.kunyomi.join(" ・ ")
                          : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Example Words */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-[#B83A3A]">
                      Example Words
                    </h4>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {item.words?.length > 0 ? (
                        item.words.map((word, index) => (
                          <div
                            key={index}
                            className="bg-[#F1ECE5] px-4 py-3 rounded-lg"
                          >
                            <p className="text-xl text-[#252220]">
                              {word}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-[#756D68]">
                          No example words available.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default KanjiLessons;
