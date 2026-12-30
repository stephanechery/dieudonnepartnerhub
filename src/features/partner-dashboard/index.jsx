import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import AuthPanel from "./components/AuthPanel";
import DashboardShell from "./components/DashboardShell";
import DashboardVisits from "./components/DashboardVisits";
import useVisitOwner from "./hooks/useVisitOwner";
import useLessonContinuity from "./hooks/useLessonContinuity";
import MobilePlatformNav from "./components/MobilePlatformNav";
import OnboardingFlow from "./components/OnboardingFlow";
import OverviewPage from "./pages/OverviewPage";
import ModulePage from "./pages/ModulePage";
import LessonPage from "./pages/LessonPage";
import InteractiveGuidesPage from "./pages/InteractiveGuidesPage";
import MaternalDataPage from "./pages/MaternalDataPage";
import MorePage from "./pages/MorePage";
import ResourcesDashboardPage from "./pages/ResourcesDashboardPage";
import TrainingPage from "./pages/TrainingPage";
import VideoHubPage from "./pages/VideoHubPage";
import LocalizedDomBoundary from "../language/LocalizedDomBoundary";
import courseCopy from "./data/training-translations.json";
import { PartnerDashboardProvider, usePartnerDashboard } from "./state/PartnerDashboardContext";
import { isConfiguredOwnerUser, trackPartnerEvent } from "./services/analyticsService";
import { getModuleState, isLessonUnlocked, isModuleUnlocked } from "./utils/progress";
import {
  applyPartnerDocumentTheme,
  getInitialPartnerDarkMode,
  getStoredTheme,
  persistPartnerTheme,
  subscribeToPartnerSystemTheme,
} from "./utils/theme";

const BASE_PATH = "/partner-dashboard";

const getSubPath = (pathname) => {
  if (!pathname.startsWith(BASE_PATH)) {
    return "/";
  }

  const raw = pathname.slice(BASE_PATH.length);
  return raw || "/";
};

const DashboardRouter = ({ pathname, visitKey, navigate, embedded = false, onExit, darkMode = false, onToggleTheme, language = "en", onLanguageChange = () => {}, translateText = (value) => value }) => {
  const {
    authUser,
    authLoading,
    profile,
    curriculum,
    dashboardMetrics: metrics,
    logout: endSession,
    saveScenarioReflection,
    submitQuiz,
    markLessonCompleted,
    saveLessonMission,
    saveProfileDetails,
    saveOnboarding,
    saveTodaySupportContext,
    markTodaySupportDone,
    trackTodaySupportResourceClick,
  } = usePartnerDashboard();

  const subPath = useMemo(() => getSubPath(pathname), [pathname]);
  const lastTrackedPath = useRef("");
  const [editingOnboarding, setEditingOnboarding] = useState(false);
  const showAdminDashboard = isConfiguredOwnerUser(authUser, profile);
  const { changed: sessionChanged, checkOwner } = useVisitOwner(authUser);
  const { started, clearReading } = useLessonContinuity({ authUser, profile, metrics, curriculum, subPath, checkOwner, sessionChanged });
  const dashboardMetrics = metrics && { ...metrics, nextLesson: { ...metrics.nextLesson, started } };
  // Keep exercise wording (including deliberately incorrect quiz options) scoped to Training.
  const courseText = useCallback((value) => {
    const index = { es: 0, fr: 1, ht: 2 }[language];
    return courseCopy[value]?.[index] ?? translateText(value);
  }, [language, translateText]);
  function logout() {
    clearReading();
    return endSession();
  }

  useEffect(() => {
    if (!authUser || subPath !== "/") setEditingOnboarding(false);
  }, [authUser, subPath]);

  useEffect(() => {
    if (!authUser || sessionChanged) return;

    const lessonMatchForTracking = subPath.match(/^\/module\/([a-z0-9-]+)\/lesson\/([a-z0-9-]+)$/i);
    const guideMatchForTracking = subPath.match(/^\/guides(?:\/([a-z0-9-]+)(?:\/[a-z0-9-]+)?)?$/i);
    const trackingPath = guideMatchForTracking?.[1]
      ? `/guides/${guideMatchForTracking[1]}`
      : subPath;
    if (lastTrackedPath.current === trackingPath) return;

    if (lessonMatchForTracking) {
      trackPartnerEvent("lesson_start", {
        uid: authUser.uid,
        email: authUser.email,
        moduleId: lessonMatchForTracking[1],
        lessonId: lessonMatchForTracking[2],
      });
    } else if (guideMatchForTracking?.[1]) {
      trackPartnerEvent("guide_open", {
        uid: authUser.uid,
        email: authUser.email,
        guideId: guideMatchForTracking[1],
      });
    } else if (guideMatchForTracking) {
      trackPartnerEvent("guide_library_open", {
        uid: authUser.uid,
        email: authUser.email,
      });
    } else if (subPath === "/video-hub") {
      trackPartnerEvent("video_hub_open", {
        uid: authUser.uid,
        email: authUser.email,
      });
    }

    lastTrackedPath.current = trackingPath;
  }, [authUser, sessionChanged, subPath]);

  if (sessionChanged) {
    return (
      <main className="grid min-h-[100dvh] place-items-center bg-slate-50 px-6 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        <div className="max-w-sm space-y-4 text-center">
          <p role="status">{translateText("Your sign-in has changed. Reload to continue.")}</p>
          <button type="button" onClick={() => window.location.reload()}
            className="min-h-12 rounded-xl bg-cyan-800 px-4 py-3 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-800 dark:bg-cyan-300 dark:text-slate-950 dark:focus-visible:outline-cyan-200">
            {translateText("Reload Partner Hub")}
          </button>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <div
        className={
          embedded
            ? `rounded-[2rem] border px-4 py-10 text-center ${darkMode ? "border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 text-slate-300 shadow-xl" : "border-slate-200 bg-gradient-to-br from-white to-slate-50 text-slate-600 shadow-sm"}`
            : `min-h-screen px-4 py-10 text-center ${darkMode ? "bg-slate-900 text-slate-300" : "bg-slate-50 text-slate-600"}`
        }
      >
        <div className="mx-auto flex max-w-md flex-col items-center gap-3">
          <div className={`h-10 w-10 animate-pulse rounded-full border-4 border-t-transparent ${darkMode ? "border-cyan-400" : "border-cyan-500"}`} />
          <p className="text-sm font-semibold">{translateText("Loading partner dashboard...")}</p>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <AuthPanel {...{ darkMode, onToggleTheme, language, onLanguageChange }} />
    );
  }

  const onboardingStatus = profile?.onboarding?.status;
  const needsOnboarding = onboardingStatus !== "completed" && onboardingStatus !== "skipped";

  if (subPath === "/" && (needsOnboarding || editingOnboarding)) {
    return (
      <OnboardingFlow
        key={authUser.uid}
        editing={!needsOnboarding}
        checkOwner={checkOwner}
        profile={profile}
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        onSave={saveOnboarding}
        onDone={() => setEditingOnboarding(false)}
        language={language}
        onLanguageChange={onLanguageChange}
      />
    );
  }

  const openOverview = () => navigate(BASE_PATH);
  const openTraining = () => navigate(`${BASE_PATH}/training`);
  const openModule = (moduleId) => navigate(`${BASE_PATH}/module/${moduleId}`);
  const openLesson = (moduleId, lessonId) =>
    navigate(`${BASE_PATH}/module/${moduleId}/lesson/${lessonId}`);
  const openGuides = () => navigate(`${BASE_PATH}/guides`);
  const openMaternalData = (highlightId = "") => {
    const highlightParam = highlightId ? `?highlight=${encodeURIComponent(highlightId)}` : "";
    navigate(`${BASE_PATH}/maternal-data${highlightParam}`);
  };
  const openMaternalDataSection = (sectionId) =>
    navigate(`${BASE_PATH}/maternal-data/${sectionId}`);
  const openResources = () => navigate(`${BASE_PATH}/resources`);
  const openResourcesSection = (sectionId) =>
    navigate(sectionId ? `${BASE_PATH}/resources/${sectionId}` : `${BASE_PATH}/resources`);
  const openMore = () => navigate(`${BASE_PATH}/more`);
  const openGuide = (guideId) => navigate(`${BASE_PATH}/guides/${guideId}`);
  const openGuideSection = (guideId, sectionId, { replace = false } = {}) =>
    navigate(`${BASE_PATH}/guides/${guideId}/${sectionId}`, replace);
  const openVideoHub = (videoId) => {
    const videoParam = videoId ? `?video=${encodeURIComponent(videoId)}` : "";
    navigate(`${BASE_PATH}/video-hub${videoParam}`);
  };
  const openTodaySupportResource = (plan) => {
    if (!plan?.resource) return;
    trackTodaySupportResourceClick(plan);

    if (plan.resource.type === "lesson") {
      openLesson(plan.resource.moduleId, plan.resource.lessonId);
      return;
    }
    if (plan.resource.type === "guide") {
      openGuideSection(plan.resource.guideId, plan.resource.sectionId);
      return;
    }
    if (plan.resource.type === "video") {
      openVideoHub(plan.resource.videoId);
      return;
    }
    openGuides();
  };
  const moduleMatch = subPath.match(/^\/module\/([a-z0-9-]+)$/i);
  const lessonMatch = subPath.match(/^\/module\/([a-z0-9-]+)\/lesson\/([a-z0-9-]+)$/i);
  const guidesMatch = subPath.match(/^\/guides(?:\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?)?$/i);
  const maternalDataMatch = subPath.match(/^\/maternal-data(?:\/([a-z0-9-]+))?$/i);
  const resourcesMatch = subPath.match(/^\/resources(?:\/([a-z0-9-]+))?$/i);
  const navigateSiteHome = () => {
    if (embedded && onExit) {
      onExit();
      return;
    }
    navigate("/");
  };

  let page = null;

  if (subPath === "/") {
    page = (
        <OverviewPage
          onEditPersonalization={() => setEditingOnboarding(true)}
          checkOwner={checkOwner}
          progressScope={authUser?.provider === "demo-org" ? "demo" : "learner"}
          metrics={dashboardMetrics}
          profile={profile}
          curriculum={curriculum}
          onOpenTraining={openTraining}
          onOpenLesson={openLesson}
          onOpenGuide={openGuide}
          onOpenVideoHub={openVideoHub}
          onOpenMaternalData={openMaternalData}
          onSelectTodayContext={saveTodaySupportContext}
          onMarkTodayDone={markTodaySupportDone}
          onOpenTodayResource={openTodaySupportResource}
          darkMode={darkMode}
          language={language}
          translateText={translateText}
        />
    );
  } else if (subPath === "/training") {
    page = (
      <TrainingPage
        language={language}
        metrics={dashboardMetrics}
        onOpenModule={openModule}
        onOpenLesson={openLesson}
        darkMode={darkMode}
        translateText={courseText}
      />
    );
  } else if (subPath === "/video-hub") {
    page = (
      <VideoHubPage
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        translateText={translateText}
      />
    );
  } else if (maternalDataMatch) {
    page = (
      <MaternalDataPage
        initialHighlightId={new URLSearchParams(window.location.search).get("highlight") || ""}
        routeSectionId={maternalDataMatch[1] || ""}
        onNavigateSection={openMaternalDataSection}
        translateText={translateText}
      />
    );
  } else if (resourcesMatch) {
    page = (
      <ResourcesDashboardPage
        language={language}
        savedScope={authUser?.provider === "demo-org" ? "demo" : "device"}
        initialResourceId={new URLSearchParams(window.location.search).get("resource") || ""}
        routeSectionId={resourcesMatch[1] || ""}
        onNavigateSection={openResourcesSection}
        translateText={translateText}
      />
    );
  } else if (subPath === "/more") {
    page = (
      <MorePage
        authUser={authUser}
        profile={profile}
        showAdminDashboard={showAdminDashboard}
        onSaveProfileDetails={saveProfileDetails}
        onEditPersonalization={() => {
          setEditingOnboarding(true);
          openOverview();
        }}
        onOpenMaternalData={openMaternalData}
        onOpenResources={openResources}
        onNavigateSiteHome={navigateSiteHome}
        onLogout={logout}
        darkMode={darkMode}
        translateText={translateText}
      />
    );
  } else if (guidesMatch) {
    page = (
      <InteractiveGuidesPage
        guideId={guidesMatch[1] || null}
        sectionId={guidesMatch[2] || null}
        onBack={openGuides}
        onBackToDashboard={openOverview}
        onOpenGuide={openGuide}
        onNavigateSection={openGuideSection}
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        language={language}
        onLanguageChange={onLanguageChange}
        translateText={translateText}
        progressScope={authUser?.provider === "demo-org" ? "demo" : "learner"}
      />
    );
  } else if (moduleMatch) {
    const moduleId = moduleMatch[1];
    const module = curriculum.modules.find((item) => item.id === moduleId);

    if (!module) {
      page = (
        <div className={`rounded-2xl border p-5 ${darkMode ? "border-rose-900/50 bg-rose-950/30 text-rose-200" : "border-rose-200 bg-rose-50 text-rose-700"}`}>
          {translateText("Module not found.")}
        </div>
      );
    } else if (!isModuleUnlocked(curriculum.modules, profile, moduleId)) {
      page = (
        <div className={`rounded-2xl border p-5 ${darkMode ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
          {translateText("This module is locked. Complete the previous module to continue progression.")}
        </div>
      );
    } else {
      page = (
        <ModulePage
          module={module}
          profile={profile}
          language={language}
          nextLesson={dashboardMetrics.nextLesson}
          onBack={openTraining}
          onOpenLesson={(lessonId) => openLesson(module.id, lessonId)}
          darkMode={darkMode}
          translateText={courseText}
        />
      );
    }
  } else if (lessonMatch) {
    const moduleId = lessonMatch[1];
    const lessonId = lessonMatch[2];
    const module = curriculum.modules.find((item) => item.id === moduleId);
    const lesson = module?.lessons.find((item) => item.id === lessonId);

    if (!module || !lesson) {
      page = (
        <div className={`rounded-2xl border p-5 ${darkMode ? "border-rose-900/50 bg-rose-950/30 text-rose-200" : "border-rose-200 bg-rose-50 text-rose-700"}`}>
          {translateText("Lesson not found.")}
        </div>
      );
    } else if (!isModuleUnlocked(curriculum.modules, profile, moduleId)) {
      page = (
        <div className={`rounded-2xl border p-5 ${darkMode ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
          {translateText("Module is locked. Complete previous module first.")}
        </div>
      );
    } else {
      const moduleState = getModuleState(profile, moduleId);
      if (!isLessonUnlocked(module, moduleState, lessonId)) {
        page = (
          <div className={`rounded-2xl border p-5 ${darkMode ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
            {translateText("Lesson is locked. Complete the previous lesson first.")}
          </div>
        );
      } else {
        page = (
          <LessonPage
            module={module}
            lesson={lesson}
            profile={profile}
            onBackToModule={() => openModule(module.id)}
            onSaveScenario={(responseText, responseKey) =>
              saveScenarioReflection(module.id, lesson.id, responseText, responseKey)
            }
            onSubmitQuiz={(answers) => submitQuiz(module.id, lesson.id, answers)}
            onCompleteLesson={() => markLessonCompleted(module.id, lesson.id)}
            onSaveMission={(completedItems) =>
              saveLessonMission(module.id, lesson.id, completedItems)
            }
            onOpenNextLesson={() => {
              const lessonIndex = module.lessons.findIndex((item) => item.id === lesson.id);
              const nextLesson = module.lessons[lessonIndex + 1];
              if (nextLesson) {
                openLesson(module.id, nextLesson.id);
                return;
              }
              openModule(module.id);
            }}
            darkMode={darkMode}
            translateText={courseText}
          />
        );
      }
    }
  } else {
    page = (
      <div className={`rounded-2xl border p-5 ${darkMode ? "border-amber-900/50 bg-amber-950/30 text-amber-100" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
        <p className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4" /> {translateText("Unknown dashboard path.")}
        </p>
        <button
          type="button"
          className={`mt-3 rounded-lg px-3 py-2 text-sm font-bold text-white ${darkMode ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-900 hover:bg-slate-800"}`}
          onClick={openOverview}
        >
          {translateText("Return to Dashboard Home")}
        </button>
      </div>
    );
  }

  // Localize legacy pages at the page boundary. The entry form, setup and
  // Today and Training translate their own controls. Do not remount a learner's
  // in-progress answers or reflection when the user changes languages.
  if (subPath !== "/" && subPath !== "/training" && !moduleMatch && !lessonMatch) {
    page = (
      <LocalizedDomBoundary key={language} language={language} translateText={translateText}>
        {page}
      </LocalizedDomBoundary>
    );
  }

  const activePlatformItem = subPath.startsWith("/video-hub")
    ? "videos"
    : subPath.startsWith("/guides")
      ? "guides"
      : subPath.startsWith("/maternal-data")
        ? "data"
        : subPath.startsWith("/resources")
          ? "resources"
        : subPath === "/more"
          ? "more"
          : subPath === "/training" || subPath.startsWith("/module/")
            ? "training"
            : "today";
  const mobileActiveItem = ["data", "resources"].includes(activePlatformItem) ? "more" : activePlatformItem;
  const mobileNav = !embedded ? (
    <MobilePlatformNav
      activeItem={mobileActiveItem}
      onNavigate={(item) => {
        if (item === "today") openOverview();
        if (item === "training") openTraining();
        if (item === "guides") openGuides();
        if (item === "data") openMaternalData();
        if (item === "resources") openResources();
        if (item === "videos") openVideoHub();
        if (item === "more") openMore();
      }}
      darkMode={darkMode}
      translateText={translateText}
    />
  ) : null;

  if (subPath === "/video-hub") {
    return (
      <>
        <div className="pb-28 md:pb-0">{page}</div>
        {mobileNav}
      </>
    );
  }

  return (
    <>
    <DashboardShell
      language={language}
      onLanguageChange={onLanguageChange}
      activeItem={activePlatformItem}
      authUser={authUser}
      metrics={dashboardMetrics}
      onLogout={logout}
      onNavigateHome={navigateSiteHome}
      onNavigatePlatform={(item) => {
        if (item === "today") openOverview();
        if (item === "training") openTraining();
        if (item === "guides") openGuides();
        if (item === "data") openMaternalData();
        if (item === "resources") openResources();
        if (item === "videos") openVideoHub();
        if (item === "more") openMore();
      }}
      embedded={embedded}
      showHomeButton={!embedded || Boolean(onExit)}
      homeLabel={embedded ? "Back to Main Guide" : "Site Home"}
      darkMode={darkMode}
      onToggleTheme={onToggleTheme}
      translateText={translateText}
    >
      <DashboardVisits key={authUser.uid} visitKey={visitKey} pathname={pathname} navigate={navigate} embedded={embedded}>
        {page}
      </DashboardVisits>
    </DashboardShell>
    {mobileNav}
    </>
  );
};

export default function PartnerDashboardApp({
  pathname,
  visitKey,
  navigate,
  embedded = false,
  onExit,
  darkMode,
  language = "en",
  onLanguageChange = () => {},
  translateText = (value) => value,
}) {
  const [embeddedPathname, setEmbeddedPathname] = useState(BASE_PATH);
  const isControlledTheme = typeof darkMode === "boolean";
  const [localDarkMode, setLocalDarkMode] = useState(() => getInitialPartnerDarkMode());
  const effectiveDarkMode = isControlledTheme ? darkMode : localDarkMode;

  useEffect(() => {
    applyPartnerDocumentTheme(effectiveDarkMode);
  }, [effectiveDarkMode]);

  useEffect(() => {
    if (isControlledTheme || getStoredTheme()) return undefined;
    return subscribeToPartnerSystemTheme(setLocalDarkMode);
  }, [isControlledTheme]);

  const toggleTheme = useCallback(() => {
    if (isControlledTheme) return;
    setLocalDarkMode((current) => {
      const next = !current;
      persistPartnerTheme(next);
      return next;
    });
  }, [isControlledTheme]);

  const resolvedPathname = embedded ? embeddedPathname : pathname;
  const resolvedNavigate = useCallback(
    (to, replace = false) => {
      if (!embedded) {
        navigate(to, replace);
        return;
      }

      if (to.startsWith(BASE_PATH)) {
        setEmbeddedPathname(to);
        return;
      }

      if (to === "/" && onExit) {
        onExit();
      }
    },
    [embedded, navigate, onExit]
  );

  return (
    <PartnerDashboardProvider>
      <DashboardRouter
          pathname={resolvedPathname}
          visitKey={visitKey}
          navigate={resolvedNavigate}
          embedded={embedded}
          onExit={onExit}
          darkMode={effectiveDarkMode}
          onToggleTheme={isControlledTheme ? undefined : toggleTheme}
          language={language}
          onLanguageChange={onLanguageChange}
          translateText={translateText}
      />
    </PartnerDashboardProvider>
  );
}
