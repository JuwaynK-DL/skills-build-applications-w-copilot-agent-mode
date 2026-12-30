import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type Workout = { _id: string; title: string; focus: string; minutes: number; difficulty: string; reason: string };
type WorkoutResponse = { suggestions: Workout[] };

export default function Workouts() {
  const email = 'mona@example.com';
  const { data, loading, error } = useApiData<WorkoutResponse>(
    `/api/workouts/suggestions/${encodeURIComponent(email)}`,
  );

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      {loading && <p role="status">Loading workout suggestions...</p>}
      {error && <p role="alert">Unable to load workout suggestions: {error}</p>}
      {!loading && !error && data?.suggestions.length === 0 && <p>No workout suggestions yet.</p>}
      {!loading && !error && data && data.suggestions.length > 0 && (
        <ul className="list-group">
          {data.suggestions.map((workout) => (
            <li className="list-group-item" key={workout._id}>
              <strong>{workout.title}</strong> - {workout.focus}, {workout.minutes} minutes ({workout.difficulty})
              <p className="mb-0">{workout.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
