import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface ProgressData {
  // Course Progress
  scrimbaProgress: number;
  unixProgress: number;
  
  // Project Completions
  completedProjects: string[];
  
  // Skill Masteries
  masteredSkills: string[];
  
  // Daily Goals
  dailyGoals: {
    date: string;
    hoursStudied: number;
    tasksCompleted: number;
    goalMet: boolean;
  }[];
  
  // Milestones
  achievedMilestones: string[];
  
  // Study Streak
  currentStreak: number;
  longestStreak: number;
  
  // Total Stats
  totalHoursStudied: number;
  totalProjectsCompleted: number;
  totalSkillsMastered: number;
}

interface ProgressContextType {
  progress: ProgressData;
  updateCourseProgress: (course: 'scrimba' | 'unix', value: number) => void;
  completeProject: (projectId: string) => void;
  masterSkill: (skillId: string) => void;
  logDailyProgress: (hoursStudied: number, tasksCompleted: number) => void;
  achieveMilestone: (milestoneId: string) => void;
  resetProgress: () => void;
}

const defaultProgress: ProgressData = {
  scrimbaProgress: 33,
  unixProgress: 11,
  completedProjects: [],
  masteredSkills: [],
  dailyGoals: [],
  achievedMilestones: [],
  currentStreak: 0,
  longestStreak: 0,
  totalHoursStudied: 0,
  totalProjectsCompleted: 0,
  totalSkillsMastered: 0,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>(defaultProgress);

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('liba-roadmap-progress');
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (error) {
        console.error('Failed to load progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('liba-roadmap-progress', JSON.stringify(progress));
  }, [progress]);

  const updateCourseProgress = (course: 'scrimba' | 'unix', value: number) => {
    setProgress(prev => ({
      ...prev,
      [course === 'scrimba' ? 'scrimbaProgress' : 'unixProgress']: Math.min(100, Math.max(0, value))
    }));
  };

  const completeProject = (projectId: string) => {
    setProgress(prev => {
      if (prev.completedProjects.includes(projectId)) return prev;
      
      return {
        ...prev,
        completedProjects: [...prev.completedProjects, projectId],
        totalProjectsCompleted: prev.totalProjectsCompleted + 1
      };
    });
  };

  const masterSkill = (skillId: string) => {
    setProgress(prev => {
      if (prev.masteredSkills.includes(skillId)) return prev;
      
      return {
        ...prev,
        masteredSkills: [...prev.masteredSkills, skillId],
        totalSkillsMastered: prev.totalSkillsMastered + 1
      };
    });
  };

  const logDailyProgress = (hoursStudied: number, tasksCompleted: number) => {
    const today = new Date().toDateString();
    
    setProgress(prev => {
      const existingGoalIndex = prev.dailyGoals.findIndex(goal => goal.date === today);
      const goalMet = hoursStudied >= 3; // 3 hours daily goal
      
      const newDailyGoals = [...prev.dailyGoals];
      
      if (existingGoalIndex >= 0) {
        newDailyGoals[existingGoalIndex] = {
          date: today,
          hoursStudied,
          tasksCompleted,
          goalMet
        };
      } else {
        newDailyGoals.push({
          date: today,
          hoursStudied,
          tasksCompleted,
          goalMet
        });
      }

      // Calculate streak
      let currentStreak = 0;
      const sortedGoals = newDailyGoals
        .filter(goal => goal.goalMet)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
      for (const goal of sortedGoals) {
        const goalDate = new Date(goal.date);
        const expectedDate = new Date();
        expectedDate.setDate(expectedDate.getDate() - currentStreak);
        
        if (goalDate.toDateString() === expectedDate.toDateString()) {
          currentStreak++;
        } else {
          break;
        }
      }

      return {
        ...prev,
        dailyGoals: newDailyGoals,
        currentStreak,
        longestStreak: Math.max(prev.longestStreak, currentStreak),
        totalHoursStudied: prev.totalHoursStudied + hoursStudied
      };
    });
  };

  const achieveMilestone = (milestoneId: string) => {
    setProgress(prev => {
      if (prev.achievedMilestones.includes(milestoneId)) return prev;
      
      return {
        ...prev,
        achievedMilestones: [...prev.achievedMilestones, milestoneId]
      };
    });
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
    localStorage.removeItem('liba-roadmap-progress');
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      updateCourseProgress,
      completeProject,
      masterSkill,
      logDailyProgress,
      achieveMilestone,
      resetProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}