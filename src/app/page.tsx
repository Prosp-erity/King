"use client";

import { useState } from "react";
import WorkoutPlan from "../components/WorkoutPlan"; // Adjusted import path

interface WorkoutPlanData {
  goal: string;
  level: string;
  workout: {
    day: string;
    exercises: {
      name: string;
      sets: number;
      reps?: string | number;
      duration?: string;
    }[];
  }[];
}

export default function Home() {
  const [goal, setGoal] = useState("build-muscle");
  const [level, setLevel] = useState("beginner");
  const [equipment, setEquipment] = useState("");
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setWorkoutPlan(null);

    try {
      const response = await fetch("/api/generate-workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ goal, level, equipment }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate workout plan");
      }

      const data = await response.json();
      setWorkoutPlan(data.workoutPlan);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start py-12 px-4 bg-gray-900 text-white">
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white">
          AI Personal Trainer
        </h1>
        <p className="text-center text-gray-400">
          Tell us about your goals, and we'll create a personalized workout plan
          for you.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="goal"
              className="block text-sm font-medium text-gray-300"
            >
              Fitness Goal
            </label>
            <select
              id="goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="build-muscle">Build Muscle</option>
              <option value="lose-weight">Lose Weight</option>
              <option value="improve-endurance">Improve Endurance</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="level"
              className="block text-sm font-medium text-gray-300"
            >
              Fitness Level
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="equipment"
              className="block text-sm font-medium text.gray-300"
            >
              Available Equipment (comma-separated)
            </label>
            <textarea
              id="equipment"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder="e.g., dumbbells, resistance bands, treadmill"
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Workout"}
          </button>
        </form>
      </div>

      {error && (
        <div className="w-full max-w-md p-4 mt-8 text-center text-white bg-red-500 rounded-lg">
          <p>Error: {error}</p>
        </div>
      )}

      {workoutPlan && <WorkoutPlan plan={workoutPlan} />}
    </main>
  );
}
