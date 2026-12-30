import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type Activity = { _id: string; type: string; minutes: number; points: number };
type ActivityResponse = { activities: Activity[] };

export default function Activities() {
  const { data, loading, error } = useApiData<ActivityResponse>('/api/activities');

  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points.">
      {loading && <p role="status">Loading activities...</p>}
      {error && <p role="alert">Unable to load activities: {error}</p>}
      {!loading && !error && data?.activities.length === 0 && <p>No activities yet.</p>}
      {!loading && !error && data && data.activities.length > 0 && (
        <ul className="list-group">
          {data.activities.map((activity) => (
            <li className="list-group-item" key={activity._id}>
              {activity.type} - {activity.minutes} minutes - {activity.points} points
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
