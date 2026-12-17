import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { FIREWALL_TYPES, CHALLENGE_LEVELS, WINBOX_MISSIONS, ACHIEVEMENTS_META } from '../data/firewallData';

const STORAGE_KEY = 'hack-the-shield-progress-v1';

const DEFAULT_PROGRESS = {
  completedMaterials: [],
  knowledgeBestScore: 0,
  knowledgeAttempts: 0,
  challengeScores: {}, // { beginner: 100, intermediate: 67 }
  solvedCases: [], // ['case-01', ...]
  completedMissions: [], // ['mission-01', ...]
};

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const markMaterialComplete = (materialId) => {
    setProgress((prev) => {
      if (prev.completedMaterials.includes(materialId)) return prev;
      return {
        ...prev,
        completedMaterials: [...prev.completedMaterials, materialId],
      };
    });
  };

  const recordKnowledgeScore = (percentage) => {
    setProgress((prev) => ({
      ...prev,
      knowledgeAttempts: prev.knowledgeAttempts + 1,
      knowledgeBestScore: Math.max(prev.knowledgeBestScore, percentage),
    }));
  };

  const recordChallengeResult = (levelId, scorePct, newlySolvedIds = []) => {
    setProgress((prev) => {
      const mergedSolved = Array.from(new Set([...prev.solvedCases, ...newlySolvedIds]));
      return {
        ...prev,
        challengeScores: {
          ...prev.challengeScores,
          [levelId]: Math.max(prev.challengeScores[levelId] || 0, scorePct),
        },
        solvedCases: mergedSolved,
      };
    });
  };

  const markMissionComplete = (missionId) => {
    setProgress((prev) => {
      if (prev.completedMissions.includes(missionId)) return prev;
      return {
        ...prev,
        completedMissions: [...prev.completedMissions, missionId],
      };
    });
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const stats = useMemo(() => {
    const totalMaterials = FIREWALL_TYPES.length;
    const materialsDone = progress.completedMaterials.length;

    const totalCases = CHALLENGE_LEVELS.reduce((acc, lvl) => acc + lvl.cases.length, 0);
    const casesSolved = progress.solvedCases.length;

    const challengeValues = Object.values(progress.challengeScores);
    const avgChallengeScore =
      challengeValues.length > 0
        ? Math.round(challengeValues.reduce((a, b) => a + b, 0) / CHALLENGE_LEVELS.length)
        : 0;

    const totalMissions = WINBOX_MISSIONS.length;
    const missionsDone = progress.completedMissions.length;

    // Weighted overall progress:
    // 25% materials read, 25% knowledge game best score, 25% challenge cases solved, 25% winbox missions
    const matPct = (materialsDone / totalMaterials) * 25;
    const knowPct = (progress.knowledgeBestScore / 100) * 25;
    const chalPct = (casesSolved / totalCases) * 25;
    const misPct = (missionsDone / totalMissions) * 25;
    const overallProgress = Math.round(matPct + knowPct + chalPct + misPct);

    const unlockedAchievements = {
      'firewall-beginner': materialsDone >= 3 || progress.knowledgeAttempts >= 1,
      'threat-analyst': Object.values(progress.challengeScores).some((s) => s >= 70),
      'network-defender': missionsDone >= 2,
      'firewall-master':
        overallProgress >= 85 &&
        materialsDone >= 5 &&
        missionsDone >= 3 &&
        casesSolved >= 6,
    };

    const achievements = ACHIEVEMENTS_META.map((a) => ({
      ...a,
      unlocked: Boolean(unlockedAchievements[a.id]),
    }));

    return {
      totalMaterials,
      materialsDone,
      totalCases,
      casesSolved,
      avgChallengeScore,
      totalMissions,
      missionsDone,
      overallProgress,
      achievements,
    };
  }, [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        stats,
        markMaterialComplete,
        recordKnowledgeScore,
        recordChallengeResult,
        markMissionComplete,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
