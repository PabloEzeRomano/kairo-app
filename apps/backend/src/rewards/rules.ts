import { TaskPriority } from "@prisma/client";

/**
 * Calculate points awarded for completing a task based on its priority
 */
export function pointsForTaskPriority(priority: TaskPriority): number {
  const pointsMap: Record<TaskPriority, number> = {
    LOW: 1,
    MEDIUM: 3,
    HIGH: 5,
    URGENT: 8,
  };

  return pointsMap[priority];
}

/**
 * Check if a streak reaches a milestone and return reward details
 */
export function milestoneForStreak(
  streak: number,
): { title: string; points: number; streak: number } | null {
  const milestones = [
    { streak: 3, title: "3-day streak", points: 10 },
    { streak: 7, title: "7-day streak", points: 20 },
    { streak: 14, title: "2-week streak", points: 50 },
    { streak: 30, title: "30-day streak", points: 100 },
    { streak: 60, title: "2-month streak", points: 200 },
    { streak: 100, title: "100-day streak", points: 500 },
    { streak: 365, title: "1-year streak", points: 1000 },
  ];

  // Find the highest milestone reached
  const reachedMilestone = milestones
    .filter((milestone) => streak >= milestone.streak)
    .sort((a, b) => b.streak - a.streak)[0];

  return reachedMilestone || null;
}

/**
 * Check if a specific milestone was just reached (not previously reached)
 */
export function isNewMilestoneReached(
  currentStreak: number,
  previousStreak: number,
): boolean {
  const currentMilestone = milestoneForStreak(currentStreak);
  const previousMilestone = milestoneForStreak(previousStreak);

  if (!currentMilestone) return false;

  // If no previous milestone or current milestone is higher
  return (
    !previousMilestone || currentMilestone.streak > previousMilestone.streak
  );
}

/**
 * Get the specific milestone that was just reached
 */
export function getNewMilestone(
  currentStreak: number,
  previousStreak: number,
): { title: string; points: number; streak: number } | null {
  if (!isNewMilestoneReached(currentStreak, previousStreak)) {
    return null;
  }

  return milestoneForStreak(currentStreak);
}
