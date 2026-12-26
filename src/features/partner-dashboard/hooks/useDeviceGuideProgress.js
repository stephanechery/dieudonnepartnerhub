import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getGuideCompletionPercent,
  readGuideRecord,
  toggleGuideSectionComplete,
  writeGuideRecord,
} from "../utils/guideProgress";

export default function useDeviceGuideProgress({
  guideId,
  sectionIds,
  routeSectionId,
  scope = "learner",
  onNavigateSection,
}) {
  const [record, setRecord] = useState(() =>
    readGuideRecord(scope, guideId, sectionIds)
  );
  const [canSave, setCanSave] = useState(true);

  const activeSectionId = sectionIds.includes(routeSectionId)
    ? routeSectionId
    : record.lastSection;
  const activeSection = Math.max(0, sectionIds.indexOf(activeSectionId));

  useEffect(() => {
    if (sectionIds.includes(routeSectionId)) return;
    onNavigateSection(activeSectionId, { replace: true });
  }, [activeSectionId, onNavigateSection, routeSectionId, sectionIds]);

  useEffect(() => {
    if (!sectionIds.includes(routeSectionId)) return;
    writeGuideRecord(scope, guideId, { ...record, lastSection: routeSectionId }, undefined, setCanSave);
  }, [guideId, record, routeSectionId, scope, sectionIds]);

  const selectSection = useCallback(
    (nextSection) => {
      const nextSectionId = sectionIds[nextSection];
      if (!nextSectionId || nextSectionId === activeSectionId) return;
      onNavigateSection(nextSectionId);
    }, [activeSectionId, onNavigateSection, sectionIds]
  );

  const toggleActiveSectionComplete = useCallback(() => {
    const next = toggleGuideSectionComplete(
      { ...record, lastSection: activeSectionId },
      activeSectionId
    );
    setRecord(next);
  }, [activeSectionId, record]);

  const completedSections = useMemo(
    () => new Set(record.completed),
    [record.completed]
  );

  return {
    canSave,
    activeSection,
    activeSectionId,
    completedSections,
    completionPercent: getGuideCompletionPercent(record.completed, sectionIds.length),
    selectSection,
    toggleActiveSectionComplete,
  };
}
