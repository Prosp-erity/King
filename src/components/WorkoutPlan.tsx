interface Exercise {
  name: string;
  sets: number;
  reps?: string | number;
  duration?: string;
}

interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

interface WorkoutPlanData {
  goal: string;
  level: string;
  workout: WorkoutDay[];
}

interface WorkoutPlanProps {
  plan: WorkoutPlanData;
}

export default function WorkoutPlan({ plan }: WorkoutPlanProps) {
  return (
    <div className="w-full max-w-2xl p-8 mt-8 space-y-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-center text-white">
        Your Personalized Workout Plan
      </h2>
      <div className="text-center">
        <p className="text-lg text-gray-300">
          <span className="font-semibold">Goal:</span> {plan.goal.replace('-', ' ')}
        </p>
        <p className="text-lg text-gray-300">
          <span className="font-semibold">Level:</span> {plan.level}
        </p>
      </div>

      <div className="space-y-6">
        {plan.workout.map((day) => (
          <div key={day.day} className="p-4 bg-gray-700 rounded-md">
            <h3 className="text-xl font-semibold text-white">{day.day}</h3>
            <ul className="mt-2 space-y-2">
              {day.exercises.map((exercise) => (
                <li
                  key={exercise.name}
                  className="flex justify-between p-2 bg-gray-600 rounded-md"
                >
                  <span className="font-medium">{exercise.name}</span>
                  <span className="text-gray-300">
                    {exercise.sets} sets
                    {exercise.reps && ` x ${exercise.reps} reps`}
                    {exercise.duration && ` for ${exercise.duration}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
