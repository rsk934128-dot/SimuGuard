import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import SimulationView from '@/components/simulation/simulation-view';
import GovernanceView from '@/components/governance/governance-view';
import AuditView from '@/components/audit/audit-view';
import AiDetectionView from '@/components/detection/ai-detection-view';
import { Clock } from '@/components/ui/clock';

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="font-headline text-2xl font-bold uppercase tracking-tight">
          CYBERSECURITY SIMULATION DOCTRINE REPOSITORY
        </h1>
        <Clock />
      </div>
      <Tabs defaultValue="detection" className="space-y-4">
        <TabsList>
          <TabsTrigger value="simulation">Simulation Resources</TabsTrigger>
          <TabsTrigger value="governance">Governance & Strategy</TabsTrigger>
          <TabsTrigger value="detection">Detection Logic</TabsTrigger>
          <TabsTrigger value="audit">Audit & Compliance</TabsTrigger>
        </TabsList>
        <TabsContent value="simulation" className="space-y-4">
          <SimulationView />
        </TabsContent>
        <TabsContent value="governance" className="space-y-4">
          <GovernanceView />
        </TabsContent>
        <TabsContent value="detection" className="space-y-4">
          <AiDetectionView />
        </TabsContent>
        <TabsContent value="audit" className="space-y-4">
          <AuditView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
