import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  LoaderCircle,
  RefreshCw,
  Target,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/authContext";
import levels from "../data/levels";

const API = import.meta.env.VITE_API_URL;

const categories = [
  {
    name: "Vocabulary",
    key: "vocabulary",
    icon: BookOpen,
    description: "Learn Japanese words and meanings.",
    route: "vocabulary",
  },
  {
    name: "Grammar",
    key: "grammar",
    icon: Languages,
    description: "Understand Japanese sentence structures.",
    route: "grammar",
  },
  {
    name: "Kanji",
    key: "kanji",
    icon: Brain,
    description: "Recognise and understand Japanese characters.",
    route: "kanji",
  },
];

const getArray = (response, possibleKeys = []) => {
  if (Array.isArray(response)) return response;

  for (const key of possibleKeys) {
    if (Array.isArray(response?.[key])) {
      return response[key];
    }
  }

  return [];
};

const getItems = (lesson, category) => {
  if (!lesson) return [];

  if (category === "vocabulary") {
    return Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];
  }

  if (category === "grammar") {
    return Array.isArray(lesson.grammar) ? lesson.grammar : [];
  }

  if (category === "kanji") {
    return Array.isArray(lesson.kanji) ? lesson.kanji : [];
  }

  return [];
};

const getTodayDate = () => {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

const getRecordDate = (record) => {
  const dateValue =
    record?.lastStudiedAt ||
    record?.updatedAt ||
    record?.completedAt ||
    record?.createdAt;

  if (!dateValue) return null;

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return null;

  return date;
};

const getLearnedCount = (records) => {
  const learnedItems = new Set();

  records.forEach((record) => {
    const category = record.category || "unknown";

    (record.items || []).forEach((item) => {
      if (item.status === "learned" && item.itemId) {
        learnedItems.add(`${category}-${item.itemId}`);
      }
    });
  });

  return learnedItems.size;
};

const PersonalSection = ({
  user,
  loading,
  navigate,
  children,
  showLogin = true,
}) => {
  if (loading) {
    if (!showLogin) return null;

    return (
      <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6 text-center">
        <LoaderCircle className="mx-auto mb-3 animate-spin text-[#B83A3A]" />
        <p className="text-sm text-[#817873]">
          Checking your account...
        </p>
      </div>
    );
  }

  if (!user) {
    if (!showLogin) return null;

    return (
      <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6 text-center">
        <GraduationCap
          size={32}
          className="mx-auto mb-3 text-[#B83A3A]"
        />

        <h3 className="mb-2 text-lg font-semibold text-[#1F1F1F]">
          Your learning journey starts here
        </h3>

        <p className="mx-auto mb-5 max-w-md text-sm text-[#817873]">
          Log in to save your learning progress and continue your Japanese
          lessons whenever you return.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="rounded-full bg-[#B83A3A] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#962E2E]"
        >
          Login to continue
        </button>
      </div>
    );
  }

  return children;
};

const LevelPage = ({ level }) => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const data = levels[level];

  const [dashboard, setDashboard] = useState(null);
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");

  const scrollToContent = () => {
    document.getElementById("level-content")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const fetchDashboard = useCallback(async () => {
    if (!user || !level) {
      setDashboard(null);
      setDashboardLoading(false);
      return;
    }

    try {
      setDashboardLoading(true);
      setDashboardError("");

      const upperLevel = level.toUpperCase();

      const endpoints = [
        `${API}/progress/${upperLevel}`,
        `${API}/lessons/${upperLevel}`,
        `${API}/grammar/${upperLevel}`,
        `${API}/kanji/${upperLevel}`,
      ];

      const responses = await Promise.all(
        endpoints.map(async (url) => {
          const response = await fetch(url, {
            method: "GET",
            credentials: "include",
          });

          if (!response.ok) {
            throw new Error(`Request failed: ${url}`);
          }

          return response.json();
        })
      );

      const progressRecords = getArray(responses[0], [
        "progress",
        "records",
        "data",
      ]);

      const vocabularyLessons = getArray(responses[1], [
        "lessons",
        "data",
      ]);

      const grammarLessons = getArray(responses[2], [
        "grammar",
        "lessons",
        "data",
      ]);

      const kanjiLessons = getArray(responses[3], [
        "kanji",
        "lessons",
        "data",
      ]);

      const totals = {
        vocabulary: vocabularyLessons.reduce(
          (total, lesson) =>
            total + getItems(lesson, "vocabulary").length,
          0
        ),

        grammar: grammarLessons.reduce(
          (total, lesson) =>
            total + getItems(lesson, "grammar").length,
          0
        ),

        kanji: kanjiLessons.reduce(
          (total, lesson) =>
            total + getItems(lesson, "kanji").length,
          0
        ),
      };

      const totalItems =
        totals.vocabulary + totals.grammar + totals.kanji;

      const learnedItems = getLearnedCount(progressRecords);

      const percentage =
        totalItems > 0
          ? Math.min(100, Math.round((learnedItems / totalItems) * 100))
          : 0;

      // Find the most recently studied lesson.
      const sortedRecords = [...progressRecords].sort((a, b) => {
        const dateA = getRecordDate(a)?.getTime() || 0;
        const dateB = getRecordDate(b)?.getTime() || 0;

        return dateB - dateA;
      });

      const latestRecord = sortedRecords[0] || null;

      let continueLearning = null;

      if (latestRecord) {
        const category = latestRecord.category || "vocabulary";

        const lessonNumber = Number(latestRecord.lessonNumber);

        const lessonCollections = {
          vocabulary: vocabularyLessons,
          grammar: grammarLessons,
          kanji: kanjiLessons,
        };

        const matchingLesson = (
          lessonCollections[category] || []
        ).find(
          (lesson) =>
            Number(lesson.lessonNumber) === lessonNumber
        );

        const items = getItems(matchingLesson, category);

        const completedCount = (latestRecord.items || []).filter(
          (item) => item.status === "learned"
        ).length;

        continueLearning = {
          category,
          lessonNumber,
          title:
            matchingLesson?.title ||
            `Lesson ${String(lessonNumber).padStart(2, "0")}`,
          completed: completedCount,
          total: items.length,
        };
      }

      // Count items learned today.
      const today = getTodayDate();
      const todayItems = new Set();

      progressRecords.forEach((record) => {
        (record.items || []).forEach((item) => {
          if (item.status !== "learned" || !item.itemId) return;

          const updatedDate = item.updatedAt
            ? new Date(item.updatedAt)
            : getRecordDate(record);

          if (
            updatedDate &&
            !Number.isNaN(updatedDate.getTime())
          ) {
            const itemDate = [
              updatedDate.getFullYear(),
              String(updatedDate.getMonth() + 1).padStart(2, "0"),
              String(updatedDate.getDate()).padStart(2, "0"),
            ].join("-");

            if (itemDate === today) {
              todayItems.add(
                `${record.category}-${item.itemId}`
              );
            }
          }
        });
      });

      setDashboard({
        progressRecords,
        totals,
        totalItems,
        learnedItems,
        percentage,
        continueLearning,
        todayCompleted: todayItems.size,
        todayTarget: 20,
      });
    } catch (error) {
      console.error("Dashboard loading error:", error);
      setDashboardError(
        "Unable to load your learning progress. Please try again."
      );
    } finally {
      setDashboardLoading(false);
    }
  }, [user, level]);

  useEffect(() => {
    if (!authLoading) {
      fetchDashboard();
    }
  }, [authLoading, fetchDashboard]);

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <h2 className="text-2xl font-semibold text-[#1F1F1F]">
            Level information not found.
          </h2>
          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-full bg-[#B83A3A] px-6 py-2.5 text-white"
          >
            Go Home
          </button>
        </div>
      </>
    );
  }

  const continueLearning = dashboard?.continueLearning;

  const todayPercentage = dashboard
    ? Math.min(
        100,
        Math.round(
          (dashboard.todayCompleted / dashboard.todayTarget) * 100
        )
      )
    : 0;

  const continueRoute = continueLearning
    ? `/${continueLearning.category}/${level.toLowerCase()}`
    : `/vocabulary/${level.toLowerCase()}`;

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section
        className="relative min-h-screen overflow-hidden"
        style={{ backgroundColor: data.bg }}
      >
        <div className="absolute inset-0 flex justify-end">
          <img
            src={data.image}
            alt={`${level} Japanese learning`}
            className="h-full w-full object-cover object-center opacity-30 md:w-3/4 md:opacity-100"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#FFF5F3] via-[#FFF5F3]/90 to-transparent" />
        </div>

        <div className="relative z-10 mx-12 flex min-h-[480px] max-w-7xl items-center  py-54 md:px-1">
          <div className="max-w-xl">
            <p
              className="mb-4 text-sm font-semibold tracking-[0.2em]"
              style={{ color: data.primary }}
            >
              {data.text}
            </p>

            <h1 className="mb-4 text-4xl font-bold leading-tight text-[#1F1F1F] md:text-6xl">
              {data.title}
            </h1>

            <p className="mb-8 max-w-lg text-base leading-7 text-[#817873] md:text-lg">
              {data.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={scrollToContent}
                className="flex items-center gap-2 rounded-full cursor-pointer px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: data.primary }}
              >
                Explore This Level
                <ArrowRight size={17} />
              </button>

              <button
                onClick={() => navigate("/")}
                className="rounded-full border cursor-pointer border-[#D8CEC7] bg-white/70 px-6 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:bg-white"
              >
                Explore Other Levels
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN LEARNING SECTION */}
      <section
        id="level-content"
        className="bg-[#F8F6F2] px-5 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p
              className="mb-2 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: data.primary }}
            >
              Your learning space
            </p>

            <h2 className="text-3xl font-bold text-[#1F1F1F] md:text-4xl">
              Your {level} Learning Journey
            </h2>

            <p className="mt-3 text-[#817873]">
              Step up your Japanese skills, one lesson at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[230px_1fr]">
            {/* SIDEBAR */}
            <aside className="h-fit rounded-2xl border border-[#EAE4DE] bg-white p-5">
              <h3 className="mb-5 text-sm font-bold text-[#1F1F1F]">
                Learning Menu
              </h3>

              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;

                  return (
                    <button
                      key={category.key}
                      onClick={() =>
                        navigate(
                          `/${category.route}/${level.toLowerCase()}`
                        )
                      }
                      className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-[#514B47] transition hover:bg-[#F8F2EF] hover:text-[#B83A3A]"
                    >
                      <Icon size={18} />
                      {category.name}
                      <ArrowRight size={15} className="ml-auto" />
                    </button>
                  );
                })}

                {level === "N5" && (
                  <>
                    <div className="my-3 border-t border-[#EEE8E2]" />

                    <button
                      onClick={() => navigate("/hiragana")}
                      className="w-full cursor-pointer rounded-xl px-3 py-3 text-left text-sm text-[#514B47] transition hover:bg-[#F8F2EF]"
                    >
                      あ Hiragana
                    </button>

                    <button
                      onClick={() => navigate("/katakana")}
                      className="w-full cursor-pointer rounded-xl px-3 py-3 text-left text-sm text-[#514B47] transition hover:bg-[#F8F2EF]"
                    >
                      ア Katakana
                    </button>
                  </>
                )}
              </div>

              <div className="my-5 border-t border-[#EEE8E2]" />

              <h3 className="mb-3 text-sm font-bold text-[#1F1F1F]">
                Other Levels
              </h3>

              <div className="space-y-1">
                {["N5", "N4", "N3", "N2", "N1"].map((item) => (
                  <button
                    key={item}
                    onClick={() =>
                      navigate(`/${item.toLowerCase()}`)
                    }
                    className={`w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm transition ${
                      item === level
                        ? "font-semibold text-[#B83A3A]"
                        : "text-[#817873] hover:bg-[#F8F2EF]"
                    }`}
                  >
                    {item} Japanese
                    {item === level && (
                      <CheckCircle2
                        size={15}
                        className="float-right mt-0.5"
                      />
                    )}
                  </button>
                ))}
              </div>
            </aside>

            {/* DASHBOARD CONTENT */}
            <main className="min-w-0 space-y-7">
              {/* OVERALL PROGRESS */}
              <PersonalSection
                user={user}
                loading={authLoading}
                navigate={navigate}
              >
                <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6 md:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="mb-1 text-sm text-[#817873]">
                        Your overall progress
                      </p>

                      <h3 className="text-2xl font-bold text-[#1F1F1F]">
                        {dashboardLoading
                          ? "Loading progress..."
                          : `${dashboard?.percentage || 0}% completed`}
                      </h3>
                    </div>

                    <button
                      onClick={fetchDashboard}
                      disabled={dashboardLoading}
                      className="flex items-center gap-2 cursor-pointer rounded-full border border-[#EAE4DE] px-4 py-2 text-sm text-[#817873] transition hover:bg-[#F8F6F2] disabled:opacity-50"
                    >
                      <RefreshCw
                        size={15}
                        className={
                          dashboardLoading ? "animate-spin" : ""
                        }
                      />
                      Refresh
                    </button>
                  </div>

                  {dashboardError ? (
                    <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                      {dashboardError}
                    </div>
                  ) : (
                    <>
                      <div className="h-3 overflow-hidden rounded-full bg-[#F0ECE8]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${
                              dashboard?.percentage || 0
                            }%`,
                            backgroundColor: data.primary,
                          }}
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#817873]">
                        <span>
                          {dashboardLoading
                            ? "Calculating..."
                            : `${dashboard?.learnedItems || 0} items learned`}
                        </span>

                        <span>
                          {dashboardLoading
                            ? " "
                            : `${dashboard?.totalItems || 0} total items`}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </PersonalSection>

              {/* CATEGORY CARDS */}
              <div>
                <div className="mb-5">
                  <h3 className="text-xl font-bold text-[#1F1F1F]">
                    Choose What to Learn
                  </h3>

                  <p className="mt-1 text-sm text-[#817873]">
                    Build your Japanese skills through these learning
                    categories.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <button
                        key={category.key}
                        onClick={() =>
                          navigate(
                            `/${category.route}/${level.toLowerCase()}`
                          )
                        }
                        className="group rounded-2xl border border-[#EAE4DE] bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div
                          className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: data.light,
                            color: data.primary,
                          }}
                        >
                          <Icon size={23} />
                        </div>

                        <h4 className="mb-2 text-lg font-bold text-[#1F1F1F]">
                          {category.name}
                        </h4>

                        <p className="mb-5 min-h-10 text-sm leading-6 text-[#817873]">
                          {category.description}
                        </p>

                        <div
                          className="flex items-center gap-2 cursor-pointer text-sm font-semibold"
                          style={{ color: data.primary }}
                        >
                          Start Learning
                          <ArrowRight
                            size={16}
                            className="transition group-hover:translate-x-1"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CONTINUE LEARNING AND TODAY'S GOAL */}
              <PersonalSection
                user={user}
                loading={authLoading}
              >
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {/* CONTINUE LEARNING */}
                  <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: data.light,
                          color: data.primary,
                        }}
                      >
                        <BookOpen size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-[#1F1F1F]">
                          Continue Learning
                        </h3>
                        <p className="text-xs text-[#817873]">
                          Pick up where you left off.
                        </p>
                      </div>
                    </div>

                    {dashboardLoading ? (
                      <div className="flex items-center gap-2 py-5 text-sm text-[#817873]">
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        Loading your recent lesson...
                      </div>
                    ) : continueLearning ? (
                      <>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#B83A3A]">
                          {continueLearning.category}
                        </p>

                        <h4 className="mb-2 text-lg font-bold text-[#1F1F1F]">
                          {continueLearning.title}
                        </h4>

                        <p className="mb-4 text-sm text-[#817873]">
                          Lesson{" "}
                          {String(
                            continueLearning.lessonNumber
                          ).padStart(2, "0")}
                        </p>

                        <div className="mb-2 flex justify-between text-xs text-[#817873]">
                          <span>Lesson progress</span>
                          <span>
                            {continueLearning.completed}/
                            {continueLearning.total}
                          </span>
                        </div>

                        <div className="mb-5 h-2 overflow-hidden rounded-full bg-[#F0ECE8]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${
                                continueLearning.total > 0
                                  ? Math.min(
                                      100,
                                      (continueLearning.completed /
                                        continueLearning.total) *
                                        100
                                    )
                                  : 0
                              }%`,
                              backgroundColor: data.primary,
                            }}
                          />
                        </div>

                        <button
                          onClick={() => navigate(continueRoute)}
                          className="flex items-center gap-2 text-sm cursor-pointer font-semibold"
                          style={{ color: data.primary }}
                        >
                          Continue Lesson
                          <ArrowRight size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <h4 className="mb-2 text-lg font-bold text-[#1F1F1F]">
                          Start your learning journey
                        </h4>

                        <p className="mb-5 text-sm text-[#817873]">
                          You haven't started a lesson in this level yet.
                          Choose a category and begin learning.
                        </p>

                        <button
                          onClick={() =>
                            navigate(
                              `/vocabulary/${level.toLowerCase()}`
                            )
                          }
                          className="flex items-center gap-2 text-sm font-semibold"
                          style={{ color: data.primary }}
                        >
                          Start First Lesson
                          <ArrowRight size={16} />
                        </button>
                      </>
                    )}
                  </div>

                  {/* TODAY'S GOAL */}
                  <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: data.light,
                          color: data.primary,
                        }}
                      >
                        <Target size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-[#1F1F1F]">
                          Today's Goal
                        </h3>

                        <p className="text-xs text-[#817873]">
                          Keep making progress every day.
                        </p>
                      </div>
                    </div>

                    <div className="mb-3 flex items-end gap-2">
                      <span className="text-4xl font-bold text-[#1F1F1F]">
                        {dashboardLoading
                          ? "..."
                          : dashboard?.todayCompleted || 0}
                      </span>

                      <span className="mb-1 text-sm text-[#817873]">
                        / {dashboard?.todayTarget || 20} items learned
                      </span>
                    </div>

                    <div className="mb-3 h-3 overflow-hidden rounded-full bg-[#F0ECE8]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${todayPercentage}%`,
                          backgroundColor: data.primary,
                        }}
                      />
                    </div>

                    <p className="text-sm text-[#817873]">
                      {dashboardLoading
                        ? "Calculating today's progress..."
                        : todayPercentage >= 100
                        ? "Great work! You've reached today's goal."
                        : `Learn ${
                            Math.max(
                              0,
                              (dashboard?.todayTarget || 20) -
                                (dashboard?.todayCompleted || 0)
                            )
                          } more items to reach your goal.`}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs text-[#9A918B]">
                      <Clock size={14} />
                      Based on items marked as learned today.
                    </div>
                  </div>
                </div>
              </PersonalSection>

              {/* BOTTOM MESSAGE */}
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ backgroundColor: data.light }}
              >
                <h3 className="mb-2 text-xl font-bold text-[#1F1F1F]">
                  一歩ずつ、前へ。
                </h3>

                <p className="max-w-2xl text-sm leading-7 text-[#625A55]">
                  Every word you learn, every grammar pattern you
                  understand, and every kanji you recognise brings you
                  one step closer to mastering Japanese. Keep going!
                </p>
              </div>
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default LevelPage;