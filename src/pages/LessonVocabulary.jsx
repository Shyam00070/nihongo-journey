
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function LessonVocabulary() {
  const { level, lessonNumber } = useParams();

  const [lesson, setLesson] = useState(null);
  const [itemStatuses, setItemStatuses] = useState({});
  const [savingItems, setSavingItems] = useState({});
  const [error, setError] = useState("");

  // Fetch lesson vocabulary
useEffect(() => {
  const fetchLesson = async () => {
    try {
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/lessons/${level}/${lessonNumber}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch lesson");
      }

      const data = await response.json();
      setLesson(data);
    } catch (err) {
      console.error("Error fetching vocabulary lesson:", err);
      setError("Unable to load vocabulary lesson.");
    }
  };

  fetchLesson();
}, [level, lessonNumber]);

  // Fetch previously saved progress
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/progress/${level}`,
          {
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch progress");
        }

        const data = await response.json();

        const currentLesson = data.progress.find(
          (progress) =>
            progress.category === "vocabulary" &&
            progress.lessonNumber === Number(lessonNumber)
        );

        if (currentLesson) {
          const savedStatuses = {};

          currentLesson.items.forEach((item) => {
            savedStatuses[String(item.itemId)] = item.status;
          });

          setItemStatuses(savedStatuses);
        }
      } catch (err) {
        console.error("Progress fetch error:", err);
      }
    };

    fetchProgress();
  }, [level, lessonNumber]);

  // Update vocabulary progress
  const updateProgress = async (itemId, status) => {
    const id = String(itemId);

    setSavingItems((prev) => ({
      ...prev,
      [id]: true,
    }));

    setError("");

    try {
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
            category: "vocabulary",
            lessonNumber: Number(lessonNumber),
            itemId: id,
            status: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save progress");
      }

      setItemStatuses((prev) => ({
        ...prev,
        [id]: status,
      }));
    } catch (err) {
      console.error("Progress update error:", err);
      setError(err.message);
    } finally {
      setSavingItems((prev) => ({
        ...prev,
        [id]: false,
      }));
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#F8F6F2]">
        <Navbar />
        <p className="p-12 text-[#756D68]">
          {error || "Loading..."}
        </p>
      </div>
    );
  }

  const statusOptions = [
    { value: "learning", label: "Learning" },
    { value: "learned", label: "Learned" },
    { value: "needs_revision", label: "Needs Revision" },
  ];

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
          {lesson.vocabulary.length} vocabulary words
        </p>

        {error && (
          <p className="mt-4 text-red-600">
            {error}
          </p>
        )}

        <div className="mt-8">
          {lesson.vocabulary.map((item) => {
            const currentStatus = itemStatuses[String(item._id)];

            return (
              <div
                key={item._id}
                className="mb-4 p-5 bg-[#FFFEFC] rounded-xl border border-[#E8E2DA]"
              >
                <h3 className="text-2xl font-bold text-[#252220]">
                  {item.word}
                </h3>

                <p className="text-[#756D68]">
                  {item.reading}
                </p>

                <p className="mt-2 text-[#252220]">
                  {item.meanings.join(", ")}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {statusOptions.map((option) => {
                    const isActive = currentStatus === option.value;
                    const isSaving = savingItems[String(item._id)];

                    return (
                      <button
                        key={option.value}
                        disabled={isSaving}
                        onClick={() =>
                          updateProgress(item._id, option.value)
                        }
                        className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200
                          ${
                            isActive
                              ? "bg-[#B83A3A] text-white border-[#B83A3A]"
                              : "bg-white text-[#756D68] border-[#E8E2DA] hover:border-[#B83A3A] hover:text-[#B83A3A]"
                          }
                          disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {isSaving ? "Saving..." : option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default LessonVocabulary;
