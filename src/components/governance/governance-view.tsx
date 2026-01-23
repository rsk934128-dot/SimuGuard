import IncidentResponseView1 from './incident-response-view-1';
import IncidentResponseView2 from './incident-response-view-2';
import GovernanceMatrix from './governance-matrix';

export default function GovernanceView() {
  return (
    <div className="grid auto-rows-fr grid-cols-1 gap-4 lg:grid-cols-3">
        <GovernanceMatrix />
        <IncidentResponseView1 />
        <IncidentResponseView2 />
    </div>
  );
}
