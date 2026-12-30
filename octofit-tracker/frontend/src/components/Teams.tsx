import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type Team = { _id: string; name: string; mascot: string; members: string[] };
type TeamResponse = { teams: Team[] };

export default function Teams() {
  const { data, loading, error } = useApiData<TeamResponse>('/api/teams');

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      {loading && <p role="status">Loading teams...</p>}
      {error && <p role="alert">Unable to load teams: {error}</p>}
      {!loading && !error && data?.teams.length === 0 && <p>No teams yet.</p>}
      {!loading && !error && data && data.teams.length > 0 && (
        <ul className="list-group">
          {data.teams.map((team) => (
            <li className="list-group-item" key={team._id}>
              <strong>{team.name}</strong> - {team.mascot} ({team.members.length} members)
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
