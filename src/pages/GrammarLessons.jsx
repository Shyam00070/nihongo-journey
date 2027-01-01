
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Navbar from "../components/Navbar";

function GrammarLesson() {
  const { level, lessonNumber } = useParams();

  const [lesson, setLesson] = useState(null);
  const [expandedItem, setExpandedItem] = useState(null);

  // Store each grammar item's progress
  const [progress, setProgress] = useState({});

  const [error, setError] = useState("");
  const [savingItem, setSavingItem] = useState(null);

  // 1. Fetch grammar lesson and saved progress
  useEffect(() => {
    const fetchData = async () => {
      try {
        setError("");

        const [lessonResponse, progressResponse] = await Promise.all([
          fetch(
            `${import.meta.env.VITE_API_URL}/grammar/${level}/${lessonNumber}`
          ),

          fetch(
            `${import.meta.env.VITE_API_URL}/progress/${level}`,
            {
              credentials: "include",
            }
          ),
        ]);

        if (!lessonResponse.ok) {
          throw new Error("Unable to fetch Grammar lesson");
        }

        if (!progressResponse.ok) {
          throw new Error("Unable to fetch saved progress");
        }

        const [lessonData, progressData] = await Promise.all([
          lessonResponse.json(),
          progressResponse.json(),
        ]);

        setLesson(lessonData);

        // Find progress for this particular grammar lesson
        const savedLesson = (progressData.progress || []).find(
          (record) =>
            record.category === "grammar" &&
            record.lessonNumber === Number(lessonNumber)
        );

        // Restore each grammar item's saved status
        const savedStatuses = {};

        if (savedLesson) {
          savedLesson.items.forEach((item) => {
            savedStatuses[item.itemId] = item.status;
          });
        }

        setProgress(savedStatuses);
      } catch (err) {
        console.error("Fetch grammar progress error:", err);
        setError(err.message || "Unable to load Grammar lesson.");
      }
    };

    fetchData();
  }, [level, lessonNumber]);

  // 2. Expand or collapse grammar details
  const handleClick = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  // 3. Update an item's progress in MongoDB
  const updateProgress = async (item, status) => {
    try {
      setError("");
      setSavingItem(item._id);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/progress/item`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            level: level.toUpperCase(),
            category: "grammar",
            lessonNumber: Number(lessonNumber),
            itemId: item._id,
            status: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong while updating progress"
        );
      }

      // Update frontend after successful saving
      setProgress((prev) => ({
        ...prev,
        [item._id]: status,
      }));
    } catch (err) {
      console.error("Update grammar progress error:", err);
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
          {lesson.grammar.length} grammar points
        </p>

        {error && (
          <p className="mt-5 text-red-600">
            {error}
          </p>
        )}

        <div className="mt-8">
          {lesson.grammar.map((item) => (
            <div
              key={item._id}
              className="mb-4 p-5 bg-[#F1ECE5] rounded-xl border border-[#E2D8CC]"
            >
              <h3 className="text-2xl font-bold text-[#252220]">
                {item.pattern}
              </h3>

              <p className="mt-2 text-[#756D68]">
                {item.meaning}
              </p>

              <div className="flex items-center justify-between">
                <p className="mt-3 text-[#252220]">
                  <span className="font-semibold">
                    Formation:
                  </span>{" "}
                  {item.formation}
                </p>

                <div
                  onClick={() => handleClick(item._id)}
                  className="bg-[#F3D9D7] p-3 rounded-full text-[#B83A3A] cursor-pointer hover:bg-[#B83A3A] hover:text-[#F3D9D7] transition-colors duration-300"
                >
                  <ChevronDown
                    size={24}
                    className={`transition-transform duration-300 ${
                      expandedItem === item._id
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </div>
              </div>

              {/* Progress buttons */}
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

              {/* Expanded examples and notes */}
              {expandedItem === item._id && (
                <div className="mt-5 pt-4 border-t border-[#E8E2DA]">
                  <h4 className="text-lg font-semibold text-[#B83A3A]">
                    Examples
                  </h4>

                  <div className="mt-3 space-y-4">
                    {item.examples?.map((example, index) => (
                      <div key={index}>
                        <p className="text-xl text-[#252220]">
                          {example.ja}
                        </p>

                        <p className="text-[#756D68] mt-1">
                          {example.en}
                        </p>
                      </div>
                    ))}
                  </div>

                  {item.notes && (
                    <div className="mt-5">
                      <h4 className="text-lg font-semibold text-[#B83A3A]">
                        Notes
                      </h4>

                      <p className="mt-2 text-[#756D68]">
                        {item.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GrammarLesson;
