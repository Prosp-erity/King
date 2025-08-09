import { NextResponse } from "next/server";

// A simple in-memory database of exercises
const exercises = {
  "build-muscle": {
    beginner: [
      { name: "Push-ups", sets: 3, reps: "8-10" },
      { name: "Dumbbell Squats", sets: 3, reps: "10-12" },
      { name: "Plank", sets: 3, duration: "30s" },
      { name: "Dumbbell Rows", sets: 3, reps: "10-12" },
    ],
    intermediate: [
      { name: "Bench Press", sets: 4, reps: "6-8" },
      { name: "Barbell Squats", sets: 4, reps: "6-8" },
      { name: "Pull-ups", sets: 3, reps: "As many as possible" },
      { name: "Deadlifts", sets: 3, reps: "5-7" },
    ],
    advanced: [
      { name: "Weighted Dips", sets: 4, reps: "8-10" },
      { name: "Heavy Squats", sets: 5, reps: "3-5" },
      { name: "Muscle-ups", sets: 4, reps: "As many as possible" },
      { name: "Clean and Jerk", sets: 3, reps: "3-5" },
    ],
  },
  "lose-weight": {
    beginner: [
      { name: "Jumping Jacks", sets: 3, duration: "60s" },
      { name: "Bodyweight Squats", sets: 3, reps: "15-20" },
      { name: "Burpees", sets: 3, reps: "10-12" },
      { name: "High Knees", sets: 3, duration: "45s" },
    ],
    intermediate: [
      { name: "Kettlebell Swings", sets: 4, reps: "15-20" },
      { name: "Box Jumps", sets: 4, reps: "10-12" },
      { name: "Rowing Machine", sets: 1, duration: "20 minutes" },
      { name: "Mountain Climbers", sets: 3, duration: "60s" },
    ],
    advanced: [
      { name: "Sprints", sets: 8, duration: "30s sprint, 60s rest" },
      { name: "Double Unders", sets: 3, reps: "50" },
      { name: "Thrusters", sets: 4, reps: "12-15" },
      { name: "HIIT Bike", sets: 1, duration: "15 minutes" },
    ],
  },
  "improve-endurance": {
    beginner: [
      { name: "Jogging", sets: 1, duration: "20-30 minutes" },
      { name: "Cycling", sets: 1, duration: "30 minutes" },
      { name: "Stair Climbing", sets: 3, duration: "5 minutes" },
    ],
    intermediate: [
      { name: "Running", sets: 1, duration: "45-60 minutes" },
      { name: "Swimming", sets: 1, duration: "30-45 minutes" },
      { name: "Circuit Training", sets: 3, reps: "10-15 per exercise" },
    ],
    advanced: [
      { name: "Long Distance Run", sets: 1, duration: "90+ minutes" },
      { name: "Interval Running", sets: 8, duration: "400m repeats" },
      { name: "Triathlon Training Brick (Bike-Run)", sets: 1, duration: "60 minutes bike, 20 minutes run" },
    ],
  },
};

type Goal = keyof typeof exercises;
type Level = keyof typeof exercises[Goal];

export async function POST(request: Request) {
  try {
    const { goal, level, equipment } = await request.json();

    if (!goal || !level) {
      return NextResponse.json(
        { error: "Goal and level are required" },
        { status: 400 }
      );
    }

    const typedGoal = goal as Goal;
    const typedLevel = level as Level;

    if (!exercises[typedGoal] || !exercises[typedGoal][typedLevel]) {
      return NextResponse.json(
        { error: "Invalid goal or level" },
        { status: 400 }
      );
    }

    // For now, the logic is simple. We'll add equipment filtering later.
    const workoutPlan = exercises[typedGoal][typedLevel];

    const structuredPlan = {
      goal: typedGoal,
      level: typedLevel,
      workout: [
        { day: "Day 1", exercises: workoutPlan.slice(0, 2) },
        { day: "Day 2", exercises: workoutPlan.slice(2, 4) },
        { day: "Day 3", exercises: workoutPlan.slice(0, 2) }, // Repeat for simplicity
      ],
    };

    return NextResponse.json({ workoutPlan: structuredPlan });
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
