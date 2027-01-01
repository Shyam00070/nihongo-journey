
import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import {
  ChartNoAxesCombined,
  CheckCircle2,
  LoaderCircle,
  RefreshCw,
  BookOpen,
  Languages,
  Brain,
  ArrowRight,
  Target,
  Trophy,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const levels = ["N5", "N4", "N3", "N2", "N1"];

const categories = [
  {
    name: "Vocabulary",
    jp: "語彙",
    key: "vocabulary",
    icon: BookOpen,
  },
  {
    name: "Grammar",
    jp: "文法",
    key: "grammar",
    icon: Languages,
  },
  {
    name: "Kanji",
    jp: "漢字",
    key: "kanji",
    icon: Brain,
  },
];

const levelColors = {
  N5: "#B83A3A",
  N4: "#B87532",
  N3: "#35658A",
  N2: "#596B8C",
  N1: "#594C69",
};

const getArray = (data, keys = []) => {
  if (Array.isArray(data)) return data;

  for (const key of keys) {
    if (Array.isArray(data?.[key])) {
      return data[key];
    }
  }

  return [];
};

const getItemId = (item) => {
  if (!item?.itemId) return null;

  if (typeof item.itemId === "object") {
    return item.itemId._id
      ? String(item.itemId._id)
      : null;
  }

  return String(item.itemId);
};

const formatDate = (date) => {
  if (!date) return "Recently studied";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Recently studied";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getTimestamp = (record) => {
  const date =
    record?.lastStudiedAt ||
    record?.updatedAt ||
    record?.completedAt ||
    record?.createdAt;

  if (!date) return 0;

  const timestamp = new Date(date).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
};

const getLearnedItems = (records, categoryKey) => {
  const learnedIds = new Set();

  records.forEach((record) => {
    if (record.category !== categoryKey) return;

    const items = Array.isArray(record.items)
      ? record.items
      : [];

    items.forEach((item) => {
      if (item.status === "learned") {
        const id = getItemId(item);

        if (id) learnedIds.add(id);
      }
    });
  });

  return learnedIds.size;
};

const getTotalItems = (lessons, categoryKey) => {
  return lessons.reduce((total, lesson) => {
    const items = lesson?.[categoryKey];

    return (
      total +
      (Array.isArray(items) ? items.length : 0)
    );
  }, 0);
};

function Progress() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProgress = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch progress and lesson data for all five levels.
      const allLevelData = await Promise.all(
        levels.map(async (level) => {
          const [
            progressRes,
            vocabularyRes,
            grammarRes,
            kanjiRes,
          ] = await Promise.all([
            fetch(`${API}/progress/${level}`, {
              credentials: "include",
            }),
            fetch(`${API}/lessons/${level}`),
            fetch(`${API}/grammar/${level}`),
            fetch(`${API}/kanji/${level}`),
          ]);

          const responses = [
            progressRes,
            vocabularyRes,
            grammarRes,
            kanjiRes,
          ];

          if (responses.some((response) => !response.ok)) {
            throw new Error(
              `Unable to load ${level} data. Check your API routes and login.`
            );
          }

          const [
            progressResult,
            vocabularyResult,
            grammarResult,
            kanjiResult,
          ] = await Promise.all(
            responses.map((response) => response.json())
          );

          const records = getArray(progressResult, [
            "progress",
            "records",
            "data",
          ]);

          const lessons = {
            vocabulary: getArray(vocabularyResult, [
              "lessons",
              "data",
            ]),
            grammar: getArray(grammarResult, [
              "grammar",
              "lessons",
              "data",
            ]),
            kanji: getArray(kanjiResult, [
              "kanji",
              "lessons",
              "data",
            ]),
          };

          const categoryData = categories.map((category) => {
            const total = getTotalItems(
              lessons[category.key],
              category.key
            );

            const completed = getLearnedItems(
              records,
              category.key
            );

            return {
              ...category,
              total,
              completed,
              percentage:
                total > 0
                  ? Math.min(
                      100,
                      Math.round((completed / total) * 100)
                    )
                  : 0,
            };
          });

          const completed = categoryData.reduce(
            (sum, category) => sum + category.completed,
            0
          );

          const total = categoryData.reduce(
            (sum, category) => sum + category.total,
            0
          );

          const activity = records
            .filter(
              (record) =>
                record.lastStudiedAt ||
                record.completedAt ||
                record.items?.length > 0
            )
            .map((record) => {
              const category = categories.find(
                (item) => item.key === record.category
              );

              const timestamp = getTimestamp(record);

              return {
                level,
                category: category?.name || record.category,
                lesson: `Lesson ${String(
                  record.lessonNumber
                ).padStart(2, "0")}`,
                date: formatDate(timestamp || null),
                timestamp,
              };
            });

          return {
            level,
            completed,
            total,
            percentage:
              total > 0
                ? Math.min(
                    100,
                    Math.round((completed / total) * 100)
                  )
                : 0,
            categories: categoryData,
            activity,
          };
        })
      );

      // Calculate combined progress across all levels.
      const overallCompleted = allLevelData.reduce(
        (sum, level) => sum + level.completed,
        0
      );

      const overallTotal = allLevelData.reduce(
        (sum, level) => sum + level.total,
        0
      );

      const overallPercentage =
        overallTotal > 0
          ? Math.min(
              100,
              Math.round(
                (overallCompleted / overallTotal) * 100
              )
            )
          : 0;

      // Combine category progress from all levels.
      const overallCategories = categories.map((category) => {
        const completed = allLevelData.reduce(
          (sum, level) => {
            const item = level.categories.find(
              (entry) => entry.key === category.key
            );

            return sum + (item?.completed || 0);
          },
          0
        );

        const total = allLevelData.reduce(
          (sum, level) => {
            const item = level.categories.find(
              (entry) => entry.key === category.key
            );

            return sum + (item?.total || 0);
          },
          0
        );

        return {
          ...category,
          completed,
          total,
          percentage:
            total > 0
              ? Math.min(
                  100,
                  Math.round((completed / total) * 100)
                )
              : 0,
        };
      });

      const recentActivity = allLevelData
        .flatMap((level) => level.activity)
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 8);

      setDashboard({
        levels: allLevelData,
        completed: overallCompleted,
        total: overallTotal,
        percentage: overallPercentage,
        categories: overallCategories,
        activity: recentActivity,
      });
    } catch (err) {
      console.error("Overall progress error:", err);
      setError(
        err.message || "Unable to load your overall progress."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  useEffect(() => {
    const handleFocus = () => {
      if (document.visibilityState === "visible") {
        fetchProgress();
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener(
        "visibilitychange",
        handleFocus
      );
    };
  }, [fetchProgress]);

  const overallData = dashboard;

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-5 py-8 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <header className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#817873]">
              NIHONGO JOURNEY
            </p>

            <h1 className="mt-2 text-3xl font-semibold text-[#282522] sm:text-4xl">
              Your Japanese journey.
            </h1>

            <p className="mt-2 text-sm text-[#817873]">
              Every step takes you closer to mastering Japanese.
            </p>
          </div>

          <button
            onClick={fetchProgress}
            disabled={loading}
            title="Refresh progress"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E8E4DF] bg-white text-[#A33B38] transition hover:bg-[#F8F2EF] disabled:opacity-50"
          >
            <RefreshCw
              size={19}
              className={loading ? "animate-spin" : ""}
            />
          </button>
        </header>

        {/* LOADING */}
        {loading && !overallData && (
          <div className="flex flex-col items-center py-24">
            <LoaderCircle
              size={34}
              className="animate-spin text-[#A33B38]"
            />

            <p className="mt-4 text-sm text-[#817873]">
              Gathering your progress across all JLPT levels...
            </p>
          </div>
        )}

        {/* ERROR */}
        {error && !overallData && (
          <div className="rounded-2xl border border-[#E8E4DF] bg-white p-8 text-center">
            <p className="text-sm text-[#A33B38]">{error}</p>

            <button
              onClick={fetchProgress}
              className="mt-5 rounded-full bg-[#A33B38] cursor-pointer px-6 py-2.5 text-sm font-semibold text-white"
            >
              Try again
            </button>
          </div>
        )}

        {/* DASHBOARD */}
        {overallData && (
          <div className={loading ? "opacity-60" : ""}>

            {/* OVERALL SUMMARY */}
            <section className="mb-10 rounded-3xl border border-[#E8E4DF] bg-white p-6 sm:p-9">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EAE7] text-[#A33B38]">
                  <ChartNoAxesCombined size={23} />
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A33B38]">
                    YOUR OVERALL PROGRESS
                  </p>

                  <h2 className="text-xl font-semibold text-[#282522]">
                    All JLPT levels combined
                  </h2>
                </div>
              </div>

              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-5xl font-semibold text-[#282522]">
                    {overallData.percentage}%
                  </h3>

                  <p className="mt-2 text-sm text-[#817873]">
                    Overall learning completion
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-semibold text-[#282522]">
                    {overallData.completed.toLocaleString("en-IN")}
                  </p>

                  <p className="text-xs text-[#817873]">
                    of{" "}
                    {overallData.total.toLocaleString("en-IN")}{" "}
                    items learned
                  </p>
                </div>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-[#E8E4DF]">
                <div
                  className="h-full rounded-full bg-[#A33B38] transition-all duration-700"
                  style={{
                    width: `${overallData.percentage}%`,
                  }}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-2xl font-semibold text-[#282522]">
                    5
                  </p>
                  <p className="text-xs text-[#817873]">
                    JLPT levels
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-semibold text-[#282522]">
                    {overallData.completed.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-[#817873]">
                    Items learned
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="text-2xl font-semibold text-[#282522]">
                    {Math.max(
                      0,
                      overallData.total - overallData.completed
                    ).toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-[#817873]">
                    Items remaining
                  </p>
                </div>
              </div>
            </section>

            {/* JLPT LEVEL PROGRESS */}
            <section className="mb-12">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider text-[#A33B38]">
                  YOUR LEARNING PATH
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#282522]">
                  Progress by JLPT level
                </h2>

                <p className="mt-2 text-sm text-[#817873]">
                  Track your journey from beginner to advanced Japanese.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {overallData.levels.map((item) => (
                  <button
                    key={item.level}
                    onClick={() =>
                      navigate(`/${item.level.toLowerCase()}`)
                    }
                    className="group rounded-2xl border border-[#E8E4DF] bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <p
                          className="text-xs font-semibold tracking-wider"
                          style={{
                            color: levelColors[item.level],
                          }}
                        >
                          JLPT LEVEL
                        </p>

                        <h3 className="mt-1 text-3xl font-semibold text-[#282522]">
                          {item.level}
                        </h3>
                      </div>

                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `${levelColors[item.level]}15`,
                          color: levelColors[item.level],
                        }}
                      >
                        <Target size={22} />
                      </div>
                    </div>

                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-[#817873]">
                        Completion
                      </span>

                      <span className="text-lg font-semibold text-[#282522]">
                        {item.percentage}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#E8E4DF]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: levelColors[item.level],
                        }}
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xs text-[#817873]">
                        {item.completed} / {item.total} learned
                      </p>

                      <span
                        className="flex items-center cursor-pointer gap-1 text-xs font-semibold"
                        style={{
                          color: levelColors[item.level],
                        }}
                      >
                        View level
                        <ArrowRight
                          size={14}
                          className="transition group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* CATEGORY BREAKDOWN */}
            <section className="mb-12">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider text-[#A33B38]">
                  YOUR SKILLS
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#282522]">
                  Learning breakdown
                </h2>

                <p className="mt-2 text-sm text-[#817873]">
                  Your combined performance across all five levels.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4DF] bg-white p-6 sm:p-8">
                <div className="space-y-8">
                  {overallData.categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <div key={category.key}>
                        <div className="mb-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8EAE7] text-[#A33B38]">
                              <Icon size={20} />
                            </div>

                            <div>
                              <h3 className="font-semibold text-[#282522]">
                                {category.name}
                              </h3>

                              <p className="text-xs text-[#A49A92]">
                                {category.jp}
                              </p>
                            </div>
                          </div>

                          <p className="text-xl font-semibold text-[#282522]">
                            {category.percentage}%
                          </p>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[#E8E4DF]">
                          <div
                            className="h-full rounded-full bg-[#A33B38] transition-all duration-500"
                            style={{
                              width: `${category.percentage}%`,
                            }}
                          />
                        </div>

                        <p className="mt-2 text-xs text-[#817873]">
                          {category.completed.toLocaleString("en-IN")}{" "}
                          of{" "}
                          {category.total.toLocaleString("en-IN")}{" "}
                          items learned
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* RECENT ACTIVITY */}
            <section className="mb-8">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider text-[#A33B38]">
                  KEEP MOVING FORWARD
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#282522]">
                  Recent activity
                </h2>

                <p className="mt-2 text-sm text-[#817873]">
                  Your latest learning activity across all levels.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4DF] bg-white p-6">
                {overallData.activity.length > 0 ? (
                  <div className="space-y-6">
                    {overallData.activity.map((item, index) => (
                      <div
                        key={`${item.level}-${item.category}-${item.lesson}-${index}`}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: `${levelColors[item.level]}15`,
                              color: levelColors[item.level],
                            }}
                          >
                            <CheckCircle2 size={19} />
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-[#282522]">
                              {item.category} · {item.lesson}
                            </h3>

                            <p className="mt-1 text-xs text-[#817873]">
                              {item.level} · {item.date}
                            </p>
                          </div>
                        </div>

                        <span
                          className="shrink-0 text-xs font-semibold"
                          style={{
                            color: levelColors[item.level],
                          }}
                        >
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <Trophy
                      size={30}
                      className="mx-auto mb-3 text-[#A49A92]"
                    />

                    <p className="text-sm font-medium text-[#282522]">
                      Your journey starts here.
                    </p>

                    <p className="mt-2 text-xs text-[#817873]">
                      Start learning to see your recent activity.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* MOTIVATIONAL SECTION */}
            <section className="rounded-3xl bg-[#F1E9E3] p-7 sm:p-9">
              <p className="mb-3 text-sm font-semibold text-[#A33B38]">
                あきらめずに頑張ろう！
              </p>

              <h2 className="text-2xl font-semibold text-[#282522]">
                One step at a time.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#817873]">
                From your first Japanese words in N5 to mastering
                advanced expressions in N1, every lesson matters.
                Keep learning, keep practising, and enjoy your
                Japanese journey.
              </p>
            </section>
          </div>
        )}

        {error && overallData && (
          <p className="mt-5 text-sm text-[#A33B38]">
            Could not refresh all progress: {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Progress;
