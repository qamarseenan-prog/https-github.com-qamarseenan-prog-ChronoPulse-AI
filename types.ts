export interface Lap {
  id: number;
  time: number;
  split: number;
}

export interface WorkoutExercise {
  name: string;
  duration: string; // e.g., "30 seconds" or "10 reps"
  notes: string;
}

export interface WorkoutPlan {
  title: string;
  exercises: WorkoutExercise[];
}

export enum TimerState {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
}